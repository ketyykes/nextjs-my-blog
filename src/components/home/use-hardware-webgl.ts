import { useSyncExternalStore } from 'react'

const SOFTWARE_RENDERER_PATTERN =
  /swiftshader|llvmpipe|softpipe|software|basic render/i

let cachedResult: boolean | null = null

/**
 * 偵測瀏覽器是否有硬體加速的 WebGL
 *
 * 軟體渲染（未啟用硬體加速、虛擬機、headless 瀏覽器）下，
 * 光是編譯 shader 與首幀就會卡住主執行緒近十秒（實測），
 * 因此沒有硬體 WebGL 時不掛載 3D 場景，改顯示靜態插圖。
 */
function detectHardwareWebGL() {
  if (cachedResult !== null) return cachedResult

  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl')

    if (!context) {
      cachedResult = false
    } else {
      const debugInfo = context.getExtension('WEBGL_debug_renderer_info')
      const renderer = debugInfo
        ? String(context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
        : ''
      cachedResult = !SOFTWARE_RENDERER_PATTERN.test(renderer)
      context.getExtension('WEBGL_lose_context')?.loseContext()
    }
  } catch {
    cachedResult = false
  }

  return cachedResult
}

const subscribe = () => () => {}

/** 伺服器端與 hydration 期間回傳 false，瀏覽器端回傳偵測結果 */
export function useHardwareWebGL() {
  return useSyncExternalStore(subscribe, detectHardwareWebGL, () => false)
}
