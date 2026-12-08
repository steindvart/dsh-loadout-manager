/**
 * The way from the Loadout Manager page to the plugin's own details on the
 * Plugins page. The `pluginNavigation` service is optional: while the Plugins
 * panel provides it, the seat holds an opener and the page shows its settings
 * button; without it the seat is empty and the button stays hidden.
 */

import { useSyncExternalStore } from 'react'

export type OpenSettings = () => void

export interface SettingsSeat {
  /** Hold `open` until the returned disposer runs. */
  provide(open: OpenSettings): () => void
  /** React hook: the current opener, or `undefined` while nothing provides one. */
  useOpenSettings(): OpenSettings | undefined
}

export function createSettingsSeat(): SettingsSeat {
  let current: OpenSettings | undefined
  const listeners = new Set<() => void>()
  const notify = (): void => { for (const listener of listeners) listener() }
  const subscribe = (listener: () => void): (() => void) => {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  }
  const read = (): OpenSettings | undefined => current
  return {
    provide(open) {
      current = open
      notify()
      return () => {
        if (current !== open) return
        current = undefined
        notify()
      }
    },
    useOpenSettings: () => useSyncExternalStore(subscribe, read, read),
  }
}
