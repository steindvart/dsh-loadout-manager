/**
 * The Turn skills line under a finished turn: the skills the turn used, the
 * `/name` calls first. Hidden when the turn used none or the line is switched
 * off on the plugin's configuration page.
 */

import { useSyncExternalStore, type ReactNode } from 'react'
import type { TurnTailOwnerProps } from '@deepseek-ai/dsh-client-ui-chat/client'
import type { ConversationLocationDataSource } from '@deepseek-ai/dsh-client-ui-conversation/client'
import { LoadoutIcon, type T } from './controls.tsx'
import { mergeTurnSkills, MODEL_SKILLS, USER_SKILLS } from './turn-skills.ts'
import { turnSkillsSetting } from './turn-skills-setting.ts'
import css from './Loadout.module.css'

type TurnSkillsTailProps = Pick<TurnTailOwnerProps, 'turn'> & { t: T }

export function TurnSkillsTail({ turn, t }: TurnSkillsTailProps): ReactNode {
  const shown = useSyncExternalStore(turnSkillsSetting.subscribe, turnSkillsSetting.getSnapshot)
  const user = useSource(turn.data.source(USER_SKILLS))
  const model = useSource(turn.data.source(MODEL_SKILLS))
  if (!shown) return null
  const skills = mergeTurnSkills(user, model)
  if (skills.length === 0) return null
  return (
    <div className={css.turnSkills}>
      <span className={css.turnSkillsMark} aria-hidden="true"><LoadoutIcon size={14} /></span>
      <span className={css.turnSkillsLabel}>{t('turnSkills.label')}</span>
      <span className={css.turnSkillsItems}>
        {skills.map(skill => (
          <span key={skill.name} className={css.turnSkill} title={t(`turnSkills.by.${skill.by}`)}>{skill.name}</span>
        ))}
      </span>
    </div>
  )
}

function useSource<Value>(source: ConversationLocationDataSource<Value>): Value {
  return useSyncExternalStore(source.subscribe, source.getSnapshot)
}
