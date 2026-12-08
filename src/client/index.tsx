/**
 * dsh-loadout-manager Client half: the Loadout Manager page in the left sidebar
 * panel list, and the Turn skills line under each finished chat turn.
 * The build wraps this module into `window.__ModuleLoader__.load({ id,
 * factory })`; its exports `inject` and `apply` form the Cordis plugin.
 */

import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-chat/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-plugin-manager/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import { LoadoutIcon, type T } from './controls.tsx'
import { LoadoutConfigPage } from './config-page.tsx'
import { LoadoutPage } from './LoadoutPage.tsx'
import { turnSkillDefinitions } from './turn-skills.ts'
import { TurnSkillsTail } from './TurnSkillsTail.tsx'
import { en, NS, ru, zh } from './locale.ts'
import { createSettingsSeat } from './plugin-settings.ts'
import { PLUGIN_NAME, PLUGIN_SLUG } from '../shared/identity.ts'

/** Sidebar entry id and `main` panel key. */
const PANEL_ID = NS

export const inject = ['slots', 'locale']

export function apply(ctx: Context): void {
  // One registration per language, so each one has its own effect label.
  ctx.effect(() => ctx.locale.register(NS, 'en', en), 'dsh-loadout-manager: locale en')
  ctx.effect(() => ctx.locale.register(NS, 'ru', ru), 'dsh-loadout-manager: locale ru')
  ctx.effect(() => ctx.locale.register(NS, 'zh', zh), 'dsh-loadout-manager: locale zh')
  const t = ctx.locale.bind(NS) as T

  // The header's settings button opens this bundle on the Plugins page while that page's navigation service is up.
  const settings = createSettingsSeat()
  ctx.inject(['pluginNavigation'], inner => {
    inner.effect(() => settings.provide(() => { inner.pluginNavigation.openBundle(PLUGIN_NAME) }), 'dsh-loadout-manager: settings button')
  })

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
    locale: NS,
    inject: () => ({ useOpenSettings: settings.useOpenSettings }),
  }, LoadoutPage))

  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    // After Plugins (0) and Automation tasks (10).
    order: 20,
    label: () => t('nav'),
    locale: NS,
  }, LoadoutIcon))

  // The plugin's configuration page on the Plugins page, keyed by the bundle
  // and the row its patch inserts, so it opens for this build's own row.
  ctx.slots.inject('plugins.row.config', () => ctx.slots.register({
    name: 'plugins.row.config',
    key: `${PLUGIN_NAME}#${PLUGIN_SLUG}`,
    locale: NS,
  }, LoadoutConfigPage))

  // The chat is optional: without the Conversation service there is no line.
  ctx.inject(['uiConversation'], (scoped) => {
    for (const definition of turnSkillDefinitions) {
      scoped.effect(() => scoped.uiConversation.events.register(definition), `dsh-loadout-manager: ${definition.kind}`)
    }
    scoped.slots.inject('conversation.chat.turnTail', () => scoped.slots.register({
      name: 'conversation.chat.turnTail',
      id: TURN_SKILLS_ID,
      // After DSH's own turn artifacts.
      order: 100,
      locale: NS,
    }, TurnSkillsTail))
  })
}

const TURN_SKILLS_ID = 'dsh-loadout-manager/turn-skills'
