# Turn skills line

Under each finished turn the chat shows a Turn skills line: the skills the turn used, the ones the user called as `/name` first, then the ones the model loaded. A turn that used no skill has no line. Hovering a name tells which way it came in.

## Where the names come from

The Client reads the session log the chat already streams, so the line works live and in a session reopened from history, and the Host takes no part. `src/client/turn-skills.ts` registers three state-only Definitions with `uiConversation.events.register`; they publish Turn data under their own kinds:

- `dsh-loadout-manager.model-skills` – one Context per turn, from `turn/start`. A `tool/call` of the `skill` tool carries the name in its arguments, and a `tool/result` with the same call id and no error confirms it.
- `dsh-loadout-manager.skill-invocations` – one Context per `/name` call. The Host injects the skill as a `user/message` with `source.kind: 'skill-invocation'`, and that event carries no turn number. So each call takes its turn from the resolved Location and, through `reader.previous`, carries the names of the earlier calls of the same turn forward. It publishes nothing. Replacement copies (a `surfaceOp` other than `append`) are skipped.
- `dsh-loadout-manager.user-skills` – one Context per turn, from `turn/end`: it reads the last call of the turn through `reader.previous` and publishes its names.

`TurnSkillsTail` sits in the `conversation.chat.turnTail` slot (order 100, after DSH's own turn artifacts) and reads both Turn data keys through `turn.data.source`. Each name appears once; a skill both called and loaded counts as called.

## Switch

The plugin's configuration page on the Plugins page has a "Show the skills each turn used" switch. It is a view preference of this browser: `localStorage` key `dsh-loadout-manager.turnSkills`, on by default, applied at once and followed by other tabs through the `storage` event. It helps when dsh-mnemon also shows its own Turn skills line.

## Limits

- Without the Conversation service (`uiConversation`) the plugin registers nothing for the chat.
- A click on a name does nothing yet: the Loadout Manager page cannot be opened on a given skill.
- A history window that starts inside a turn, after its `/name` calls, has no earlier invocation to read back, so that turn shows only the skills the model loaded.
