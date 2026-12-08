/**
 * The Turn skills Definitions, driven the way the DSH Conversation engine
 * drives them: every event goes through `match`, the earliest start match
 * creates State, later matches update it, `reader.previous` looks back at the
 * nearest earlier Context of a kind, and each Context publishes Turn data under
 * its own kind. `skillsOfTurn` then reads a Turn's data as the line shows it.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import type {
  ConversationLocation, ConversationLocationData, ConversationMatch, ConversationMatchHandler, ConversationNodeContext,
  ConversationNodeDefinitionInput,
} from '@deepseek-ai/dsh-client-ui-conversation/client'
import { skillsOfTurn, turnSkillDefinitions } from '../src/client/turn-skills.ts'

interface Event { type: string, seq: number, time: number, data: unknown, surfaceOp?: unknown }

interface Context {
  kind: string
  id: string
  matches: ConversationMatch[]
  start?: ConversationMatch
  startSeq?: number
  state?: unknown
}

/** Replay events through the Definitions; returns each Turn's published data. */
function replay(definitions: readonly ConversationNodeDefinitionInput[], events: readonly Event[]): Map<number, Map<string, unknown>> {
  const contexts = new Map<string, Context>()
  let turn: number | undefined
  for (const event of events) {
    if (event.type === 'turn/start') turn = (event.data as { turn: number }).turn
    const location = (turn === undefined
      ? { kind: 'session' }
      : { kind: 'turn', turn: { turn } }) as unknown as ConversationLocation
    for (const definition of definitions) {
      const handler: ConversationMatchHandler | undefined = typeof definition.match === 'function'
        ? definition.match
        : definition.match[event.type]
      const result = handler?.(event as never) ?? null
      if (result === null) continue
      const key = `${definition.kind}\u0000${result.id}`
      let context = contexts.get(key)
      if (context === undefined) {
        context = { kind: definition.kind, id: result.id, matches: [] }
        contexts.set(key, context)
      }
      const match = { event, role: result.role, location } as unknown as ConversationMatch
      const snapshot = () => ({ key, kind: context.kind, id: context.id, matches: context.matches, start: context.start, state: context.state, current: new Map() })
      if (result.role === 'start' && context.start === undefined) {
        if (context.matches.length > 0) throw new Error(`${key} received an update before its start Match`)
        context.matches.push(match)
        context.start = match
        context.startSeq = event.seq
        const reader = {
          previous: (kind: string) => {
            const candidates = [...contexts.values()]
              .filter(other => other.kind === kind && other.startSeq !== undefined && other.startSeq < event.seq && other.state !== undefined)
              .sort((left, right) => (right.startSeq ?? 0) - (left.startSeq ?? 0))
            const found = candidates[0]
            return found === undefined ? undefined : { key: found.id, kind, id: found.id, startSeq: found.startSeq, state: found.state, matches: found.matches }
          },
        }
        context.state = definition.start(snapshot() as never, match as never, reader as never)
      } else {
        context.matches.push(match)
        if (context.state !== undefined) context.state = definition.update(snapshot() as never, match)
      }
    }
    if (event.type === 'turn/end') turn = undefined
  }
  const turns = new Map<number, Map<string, unknown>>()
  for (const context of contexts.values()) {
    const definition = definitions.find(candidate => candidate.kind === context.kind)!
    const snapshot = { key: context.id, kind: context.kind, id: context.id, matches: context.matches, start: context.start, state: context.state, current: new Map() }
    const data = definition.buildLocationData?.(snapshot as ConversationNodeContext, 'turn', null) as ConversationLocationData | null | undefined
    if (data === null || data === undefined) continue
    assert.equal(data.kind, 'turn')
    assert.equal(data.key, context.kind, 'a Context publishes under its own kind')
    const values = turns.get(data.turn) ?? new Map<string, unknown>()
    assert.ok(!values.has(data.key), `two Contexts published ${data.key} for turn ${data.turn}`)
    values.set(data.key, data.value)
    turns.set(data.turn, values)
  }
  return turns
}

function skillsAt(turns: Map<number, Map<string, unknown>>, turn: number) {
  const values = turns.get(turn)
  return skillsOfTurn({ get: (key: string) => values?.get(key) } as never)
}

/** A session log under construction: `seq` grows by one per event. */
function log() {
  const events: Event[] = []
  const push = (type: string, data: unknown, extra: Partial<Event> = {}) => { events.push({ type, seq: events.length + 1, time: 0, data, ...extra }) }
  let call = 0
  const api = {
    events,
    turn(turn: number, body: () => void) {
      push('turn/start', { turn })
      body()
      push('turn/end', { turn, reason: { kind: 'completed' } })
      return api
    },
    loads(turn: number, name: string, { failed = false }: { failed?: boolean } = {}) {
      const callId = `call-${++call}`
      push('tool/call', { turn, step: 1, callId, name: 'skill', arguments: JSON.stringify({ name }) })
      push('tool/result', {
        turn, step: 1,
        message: { id: `m-${callId}`, role: 'tool', content: [], source: { kind: 'tool', callId }, toolCallId: callId, ...failed ? { isError: true } : {} },
      }, { surfaceOp: 'append' })
    },
    tool(turn: number, name: string) {
      const callId = `call-${++call}`
      push('tool/call', { turn, step: 1, callId, name, arguments: JSON.stringify({ file_path: '/tmp/a' }) })
      push('tool/result', { turn, step: 1, message: { id: `m-${callId}`, role: 'tool', content: [], source: { kind: 'tool', callId }, toolCallId: callId } }, { surfaceOp: 'append' })
    },
    says(text: string) {
      push('user/message', { id: `u-${events.length}`, role: 'user', content: [{ type: 'text', text }], source: { kind: 'user' } }, { surfaceOp: 'append' })
    },
    invokes(name: string, surfaceOp: unknown = 'append') {
      push('user/message', {
        id: `i-${events.length}`, role: 'user', content: [{ type: 'text', text: `<skill_content name="${name}">` }],
        source: { kind: 'skill-invocation', name, form: 'instructions' },
      }, { surfaceOp })
    },
  }
  return api
}

test('a skill the model loaded with the skill tool is listed under its turn', () => {
  const session = log()
  session.turn(1, () => {
    session.says('write the tests first')
    session.loads(1, 'tdd')
    session.tool(1, 'write')
  })
  const turns = replay(turnSkillDefinitions, session.events)
  assert.deepEqual(skillsAt(turns, 1), [{ name: 'tdd', by: 'model' }])
})

test('a failed skill call and a turn with no skill leave the line empty', () => {
  const session = log()
  session.turn(1, () => {
    session.loads(1, 'missing', { failed: true })
  })
  session.turn(2, () => {
    session.tool(2, 'write')
  })
  const turns = replay(turnSkillDefinitions, session.events)
  assert.deepEqual(skillsAt(turns, 1), [])
  assert.deepEqual(skillsAt(turns, 2), [])
})

test('skills called as /name are listed under their turn, before the ones the model loaded', () => {
  const session = log()
  session.turn(1, () => {
    session.says('/create-issue /humanizer file it')
    session.invokes('create-issue')
    session.invokes('humanizer')
    session.loads(1, 'tdd')
  })
  session.turn(2, () => {
    session.says('thanks')
  })
  session.turn(3, () => {
    session.invokes('tdd')
  })
  const turns = replay(turnSkillDefinitions, session.events)
  assert.deepEqual(skillsAt(turns, 1), [
    { name: 'create-issue', by: 'user' },
    { name: 'humanizer', by: 'user' },
    { name: 'tdd', by: 'model' },
  ])
  assert.deepEqual(skillsAt(turns, 2), [], 'a turn does not inherit the previous turn\'s calls')
  assert.deepEqual(skillsAt(turns, 3), [{ name: 'tdd', by: 'user' }])
})

test('a skill used twice in a turn is listed once, as the call that came first', () => {
  const session = log()
  session.turn(1, () => {
    session.invokes('tdd')
    session.loads(1, 'tdd')
    session.loads(1, 'humanizer')
    session.loads(1, 'humanizer')
  })
  const turns = replay(turnSkillDefinitions, session.events)
  assert.deepEqual(skillsAt(turns, 1), [{ name: 'tdd', by: 'user' }, { name: 'humanizer', by: 'model' }])
})

test('a compaction copy of an invocation does not count as a new call', () => {
  const session = log()
  session.turn(1, () => {
    session.invokes('tdd')
  })
  session.turn(2, () => {
    session.invokes('tdd', { op: 'replace', from: 1, to: 9 })
  })
  const turns = replay(turnSkillDefinitions, session.events)
  assert.deepEqual(skillsAt(turns, 1), [{ name: 'tdd', by: 'user' }])
  assert.deepEqual(skillsAt(turns, 2), [])
})
