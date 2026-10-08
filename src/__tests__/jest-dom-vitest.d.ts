/**
 * vitest 5 將 `Assertion` 介面改為 `<R, T>` 雙型別參數，
 * 但 @testing-library/jest-dom（截至 v7.0.1）內建的 vitest 型別擴充
 * 仍是舊的單參數寫法，導致介面合併失效、matcher 缺少型別。
 * 這裡以與 vitest 5 相同的型別參數列重新擴充。
 * 待 jest-dom 官方支援 vitest 5 後即可移除此檔。
 */
/* eslint-disable @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unused-vars --
   介面合併需要與 vitest 原始宣告完全相同的型別參數列（含未使用的 T），
   且擴充介面本身不需要新增成員 */
import type { TestingLibraryMatchers } from '@testing-library/jest-dom/matchers'

declare module 'vitest' {
  interface Assertion<R extends void | Promise<void> = void, T = unknown>
    extends TestingLibraryMatchers<unknown, R> {}
  interface AsymmetricMatchersContaining
    extends TestingLibraryMatchers<unknown, void> {}
}
