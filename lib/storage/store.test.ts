import { toggleTheme } from './actions'
import { DEFAULT_STATE, STORAGE_KEY } from './schema'
import { createStore } from './store'

function fakeStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  }
}

function storageEvent(key: string | null) {
  return Object.assign(new Event('storage'), { key })
}

describe('createStore', () => {
  it('returns the same snapshot object until the stored string changes', () => {
    const storage = fakeStorage({ [STORAGE_KEY]: '{"themes":["oceans"]}' })
    const store = createStore(() => storage, null)
    const first = store.getSnapshot()
    expect(store.getSnapshot()).toBe(first)
    storage.data.set(STORAGE_KEY, '{"themes":["climat"]}')
    expect(store.getSnapshot()).not.toBe(first)
    expect(store.getSnapshot().themes).toEqual(['climat'])
  })

  it('falls back to defaults on a corrupted value', () => {
    const store = createStore(() => fakeStorage({ [STORAGE_KEY]: '{oops' }), null)
    expect(store.getSnapshot()).toEqual(DEFAULT_STATE)
  })

  it('serves the defaults as the server snapshot', () => {
    const store = createStore(() => fakeStorage({ [STORAGE_KEY]: '{"themes":["a"]}' }), null)
    expect(store.getServerSnapshot()).toBe(DEFAULT_STATE)
  })

  it('writes an update and notifies subscribers', () => {
    const storage = fakeStorage()
    const store = createStore(() => storage, null)
    const listener = vi.fn()
    store.subscribe(listener)
    store.update((s) => toggleTheme(s, 'oceans'))
    expect(JSON.parse(storage.data.get(STORAGE_KEY) ?? '')).toMatchObject({ themes: ['oceans'] })
    expect(store.getSnapshot().themes).toEqual(['oceans'])
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('skips the write when a transition changes nothing', () => {
    const storage = fakeStorage()
    const store = createStore(() => storage, null)
    const listener = vi.fn()
    store.subscribe(listener)
    store.update((s) => s)
    expect(storage.data.size).toBe(0)
    expect(listener).not.toHaveBeenCalled()
  })

  it('notifies on another tab’s change to our key only, and stops after unsubscribing', () => {
    const events = new EventTarget()
    const store = createStore(() => fakeStorage(), events)
    const listener = vi.fn()
    const unsubscribe = store.subscribe(listener)
    events.dispatchEvent(storageEvent('someone-else'))
    events.dispatchEvent(storageEvent(STORAGE_KEY))
    events.dispatchEvent(storageEvent(null))
    expect(listener).toHaveBeenCalledTimes(2)
    unsubscribe()
    events.dispatchEvent(storageEvent(STORAGE_KEY))
    expect(listener).toHaveBeenCalledTimes(2)
  })

  it('keeps working in memory when storage is missing or throws', () => {
    const throwing = {
      getItem: () => null,
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    }
    for (const store of [createStore(() => null, null), createStore(() => throwing, null)]) {
      store.update((s) => toggleTheme(s, 'oceans'))
      expect(store.getSnapshot().themes).toEqual(['oceans'])
    }
  })
})
