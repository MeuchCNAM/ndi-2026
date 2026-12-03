/*
 * The one owner of localStorage (D-009). An external store shaped for
 * React's useSyncExternalStore (hooks/use-store.ts uses it):
 *
 *   store.getSnapshot()        the current StoreState; the same object until
 *                              the stored string changes (React needs that,
 *                              or it re-renders forever)
 *   store.getServerSnapshot()  DEFAULT_STATE: the server and the hydration
 *                              render show the empty state, then React
 *                              re-renders with the stored one (no mismatch)
 *   store.subscribe(listener)  our own writes + the `storage` event (other tabs)
 *   store.update(fn)           apply a pure transition (lib/storage/actions.ts)
 *
 * createStore() takes the storage and the event target so tests can pass
 * fakes; `store` is the app's instance, on window.localStorage.
 */

import { DEFAULT_STATE, parseState, serializeState, STORAGE_KEY, type StoreState } from './schema'

type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem'>

export function createStore(getStorage: () => KeyValueStorage | null, events: EventTarget | null) {
  const listeners = new Set<() => void>()
  // Used when storage is missing or refuses writes (private mode, quota):
  // the app keeps working for this session instead of losing every change.
  let memoryRaw: string | null = null
  let useMemory = false
  let cachedRaw: string | null | undefined
  let cachedState: StoreState = DEFAULT_STATE

  function readRaw(): string | null {
    if (useMemory) return memoryRaw
    try {
      const storage = getStorage()
      if (storage) return storage.getItem(STORAGE_KEY)
    } catch {
      // Reading localStorage can throw (blocked cookies): fall through.
    }
    useMemory = true
    return memoryRaw
  }

  function getSnapshot(): StoreState {
    const raw = readRaw()
    if (raw !== cachedRaw) {
      cachedRaw = raw
      cachedState = parseState(raw)
    }
    return cachedState
  }

  function emit() {
    for (const listener of listeners) listener()
  }

  function update(transition: (state: StoreState) => StoreState) {
    const current = getSnapshot()
    const next = transition(current)
    if (next === current) return
    const raw = serializeState(next)
    memoryRaw = raw
    if (!useMemory) {
      try {
        getStorage()?.setItem(STORAGE_KEY, raw)
      } catch {
        useMemory = true
      }
    }
    emit()
  }

  function onStorage(event: Event) {
    const key = (event as StorageEvent).key
    // `key` is null when another tab cleared the whole storage.
    if (key === STORAGE_KEY || key === null) emit()
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    if (listeners.size === 1) events?.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) events?.removeEventListener('storage', onStorage)
    }
  }

  return { getSnapshot, getServerSnapshot: () => DEFAULT_STATE, subscribe, update }
}

const isBrowser = typeof window !== 'undefined'

export const store = createStore(
  () => (isBrowser ? window.localStorage : null),
  isBrowser ? window : null,
)
