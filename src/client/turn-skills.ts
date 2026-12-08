/**
 * Which skills each turn used, derived on the Client from the session log the
 * chat already streams, so the Turn skills line works live and in a session
 * reopened from history without a Host route. State-only Conversation
 * Definitions publish the names as Turn data; `skillsOfTurn` reads them back.
 *
 * - The model loads a skill with the `skill` tool: a `tool/call` carries the
 *   name, and a successful `tool/result` with the same call id confirms it.
 * - The user calls `/name`: the Host injects the skill as a `user/message`
 *   whose `source.kind` is `skill-invocation`. That event carries no turn
 *   number, so each invocation is its own Context that takes its turn from the
 *   resolved Location and carries the names of the earlier invocations of the
 *   same turn forward. At `turn/end` a per-turn Context reads the last one.
 */

import type {
  ConversationLocationDataStore, ConversationNodeDefinition, ConversationNodeDefinitionInput, ConversationTurnDataMap,
} from '@deepseek-ai/dsh-client-ui-conversation/client'

export interface TurnSkill {
  name: string
  /** `model`: loaded with the `skill` tool; `user`: called as `/name`. */
  by: 'model' | 'user'
}

export const MODEL_SKILLS = 'dsh-loadout-manager.model-skills'
export const USER_SKILLS = 'dsh-loadout-manager.user-skills'
const SKILL_INVOCATIONS = 'dsh-loadout-manager.skill-invocations'

declare module '@deepseek-ai/dsh-client-ui-conversation/client' {
  interface ConversationTurnDataMap {
    /** Skills the model loaded in this turn, in first-seen order. */
    'dsh-loadout-manager.model-skills': readonly string[]
    /** Skills the user called as `/name` in this turn, in call order. */
    'dsh-loadout-manager.user-skills': readonly string[]
  }
}

interface ModelSkillsState {
  readonly turn: number
  /** Pending `skill` calls by call id. */
  readonly calls: ReadonlyMap<string, string>
  readonly names: readonly string[]
}

const modelSkills: ConversationNodeDefinition<ModelSkillsState> = {
  kind: MODEL_SKILLS,
  match: (event) => {
    if (event.type === 'turn/start') return { id: String(event.data.turn), role: 'start' }
    if (event.type === 'tool/call' || event.type === 'tool/result') return { id: String(event.data.turn), role: 'update' }
    return null
  },
  start: (_context, match) => {
    if (match.event.type !== 'turn/start') throw new Error(`${MODEL_SKILLS} starts at turn/start`)
    return { turn: match.event.data.turn, calls: new Map(), names: [] }
  },
  update: (context, match) => {
    const state = context.state
    const event = match.event
    if (event.type === 'tool/call') {
      const name = event.data.name === 'skill' ? skillArgument(event.data.arguments) : undefined
      if (name === undefined) return state
      return { ...state, calls: new Map(state.calls).set(String(event.data.callId), name) }
    }
    if (event.type !== 'tool/result') return state
    const message = event.data.message
    const callId = String(message.source.callId)
    const name = state.calls.get(callId)
    if (name === undefined || message.isError === true || event.data.error !== undefined) return state
    return state.names.includes(name) ? state : { ...state, names: [...state.names, name] }
  },
  buildLocationData: publishNames(MODEL_SKILLS),
}

interface InvocationsState {
  /** Turn of this invocation; `undefined` outside a turn. */
  readonly turn: number | undefined
  /** This and the earlier invocations of the same turn. */
  readonly names: readonly string[]
}

const invocations: ConversationNodeDefinition<InvocationsState> = {
  kind: SKILL_INVOCATIONS,
  match: (event) => {
    if (event.type !== 'user/message' || event.surfaceOp !== 'append') return null
    return invokedSkill(event.data.source) === undefined ? null : { id: String(event.data.id), role: 'start' }
  },
  start: (_context, match, reader) => {
    const name = match.event.type === 'user/message' ? invokedSkill(match.event.data.source) : undefined
    const location = match.location
    const turn = location.kind === 'turn' || location.kind === 'step' ? location.turn.turn : undefined
    if (name === undefined || turn === undefined) return { turn, names: [] }
    const earlier = reader.previous<InvocationsState>(SKILL_INVOCATIONS)?.state
    const names = earlier?.turn === turn ? earlier.names : []
    return { turn, names: names.includes(name) ? names : [...names, name] }
  },
  update: context => context.state,
  publication: () => 'none',
}

interface UserSkillsState {
  readonly turn: number
  readonly names: readonly string[]
}

const userSkills: ConversationNodeDefinition<UserSkillsState> = {
  kind: USER_SKILLS,
  match: event => event.type === 'turn/end' ? { id: String(event.data.turn), role: 'start' } : null,
  start: (_context, match, reader) => {
    if (match.event.type !== 'turn/end') throw new Error(`${USER_SKILLS} starts at turn/end`)
    const turn = match.event.data.turn
    const last = reader.previous<InvocationsState>(SKILL_INVOCATIONS)?.state
    return { turn, names: last !== undefined && last.turn === turn ? last.names : [] }
  },
  update: context => context.state,
  buildLocationData: publishNames(USER_SKILLS),
}

/** Publish a per-turn Context's names as Turn data under its kind, keeping the value while it is unchanged. */
function publishNames(key: typeof MODEL_SKILLS | typeof USER_SKILLS): NonNullable<ConversationNodeDefinition<{ readonly turn: number, readonly names: readonly string[] }>['buildLocationData']> {
  return (context, scope, previous) => {
    const state = context.state
    if (scope !== 'turn' || state === undefined || state.names.length === 0) return null
    if (previous?.kind === 'turn' && previous.key === key && previous.value === state.names) return previous
    return { kind: 'turn', turn: state.turn, key, value: state.names }
  }
}

/** Registered with `uiConversation.events.register`, in this order. */
export const turnSkillDefinitions: readonly ConversationNodeDefinitionInput[] = [
  modelSkills as unknown as ConversationNodeDefinitionInput,
  invocations as unknown as ConversationNodeDefinitionInput,
  userSkills as unknown as ConversationNodeDefinitionInput,
]

/** The skills one turn used, for the Turn skills line. */
export function skillsOfTurn(data: Pick<ConversationLocationDataStore<ConversationTurnDataMap>, 'get'>): TurnSkill[] {
  return mergeTurnSkills(data.get(USER_SKILLS), data.get(MODEL_SKILLS))
}

/** `/name` calls first, then the model's loads, each name once. */
export function mergeTurnSkills(user: readonly string[] = [], model: readonly string[] = []): TurnSkill[] {
  const skills: TurnSkill[] = user.map(name => ({ name, by: 'user' }))
  for (const name of model) {
    if (!skills.some(skill => skill.name === name)) skills.push({ name, by: 'model' })
  }
  return skills
}

function invokedSkill(source: unknown): string | undefined {
  if (typeof source !== 'object' || source === null) return undefined
  const { kind, name } = source as { kind?: unknown, name?: unknown }
  return kind === 'skill-invocation' ? skillName(name) : undefined
}

function skillArgument(raw: string): string | undefined {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return undefined
  }
  return typeof parsed === 'object' && parsed !== null ? skillName((parsed as { name?: unknown }).name) : undefined
}

function skillName(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined
}
