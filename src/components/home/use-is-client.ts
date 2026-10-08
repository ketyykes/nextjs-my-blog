import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * 是否已在瀏覽器端渲染
 *
 * 伺服器與 hydration 期間回傳 false，之後回傳 true；
 * 用來延後依賴 window、主題或日期的內容，避免 hydration 不一致。
 */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}
