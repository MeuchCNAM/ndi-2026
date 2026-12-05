'use client'
// Marks a scrolling list with `data-more-above` / `data-more-below` while
// there is more of it past that edge (#154), so its classes can fade the
// cut edge: a row cut through the middle then reads as « it scrolls ».
// Attributes, not state: scrolling never re-renders the list. A
// ResizeObserver catches the window or the content changing size.
//
// A callback ref, not an effect: the sheet's list mounts in a portal after
// its open state changes, when an effect would still find the ref empty.
// It fills `ref` too, for callers that need the element.
import { type RefObject, useCallback } from 'react'

function track(list: HTMLElement) {
  const update = () => {
    const { scrollTop, clientHeight, scrollHeight } = list
    list.toggleAttribute('data-more-above', scrollTop > 1)
    list.toggleAttribute('data-more-below', scrollTop + clientHeight < scrollHeight - 1)
  }
  update()
  list.addEventListener('scroll', update, { passive: true })
  const observer = new ResizeObserver(update)
  observer.observe(list)
  if (list.firstElementChild) observer.observe(list.firstElementChild)
  return () => {
    list.removeEventListener('scroll', update)
    observer.disconnect()
  }
}

export function useScrollEdges<T extends HTMLElement>(ref: RefObject<T | null>) {
  return useCallback(
    (list: T | null) => {
      ref.current = list
      return list ? track(list) : undefined
    },
    [ref],
  )
}
