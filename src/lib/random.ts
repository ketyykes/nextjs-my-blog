/**
 * 可重現的偽隨機數產生器（mulberry32）
 *
 * 星空、星系與土星環的粒子分佈使用固定種子，每次載入都長得一樣，
 * 也避免在 render 期間呼叫不純的 Math.random。
 */
export function createRandom(seed: number) {
  let state = seed >>> 0

  return function random() {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
