/**
 * Whether the Turn skills line shows under each turn. A view preference of
 * this browser, kept in `localStorage` next to the page's other choices; on by
 * default. Other tabs follow through the `storage` event.
 */

import { useSyncExternalStore } from 'react'
import { stored } from './api.ts'

const KEY = 'dsh-loadout-manager.turnSkills'
const listeners = new Set<() => void>()
let watching = false

function onStorage(event: StorageEvent): void {
  if (event.key === KEY) notify()
}

function notify(): void {
  for (const listener of [...listeners]) listener()
}

export const turnSkillsSetting = {
  getSnapshot(): boolean {
    return stored.read(KEY) !== 'off'
  },
  subscribe(listener: () => void): () => void {
    listeners.add(listener)
    if (!watching) {
      window.addEventListener('storage', onStorage)
      watching = true
    }
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0 && watching) {
        window.removeEventListener('storage', onStorage)
        watching = false
      }
    }
  },
  set(shown: boolean): void {
    stored.write(KEY, shown ? 'on' : 'off')
    notify()
  },
}

/** Whether the Turn skills line shows; re-renders when the switch changes. */
export function useTurnSkillsShown(): boolean {
  return useSyncExternalStore(turnSkillsSetting.subscribe, turnSkillsSetting.getSnapshot)
}
