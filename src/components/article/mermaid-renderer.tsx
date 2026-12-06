'use client'

import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'

interface MermaidRendererProps {
  content: string
}

/**
 * 圖表畫在固定的青瓷淡綠圖版上（兩種模式都一樣，就像程式碼區塊兩種模式都是玄色），
 * 因為 Mermaid 把顏色寫死在 SVG 裡，切換主題時不會重畫。
 */
export const MERMAID_THEME_VARIABLES = {
  background: '#e7f7ef',
  primaryColor: '#f4fbf7',
  primaryBorderColor: '#7a5a22',
  primaryTextColor: '#020618',
  secondaryColor: '#dcefe7',
  tertiaryColor: '#eef7f2',
  lineColor: '#101a2f',
  textColor: '#020618',
  noteBkgColor: '#f4fbf7',
  noteBorderColor: '#c50031',
}

/**
 * Mermaid 程式碼區塊的選擇器
 *
 * rehype-pretty-code 輸出的是 `data-language="mermaid"`，不會有 `language-mermaid` 類別；
 * 兩種都比對，舊格式的 HTML 也能渲染。
 */
export const MERMAID_CODE_SELECTOR =
  'code.language-mermaid, code[data-language="mermaid"]'

interface RenderError {
  id: string
  message: string
}

export function MermaidRenderer({ content }: MermaidRendererProps) {
  const initialized = useRef(false)
  const [errors, setErrors] = useState<RenderError[]>([])

  useEffect(() => {
    const renderMermaid = async () => {
      if (initialized.current) return
      initialized.current = true

      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        themeVariables: MERMAID_THEME_VARIABLES,
        securityLevel: 'loose',
      })

      const codeBlocks = document.querySelectorAll(MERMAID_CODE_SELECTOR)
      const newErrors: RenderError[] = []

      for (const block of codeBlocks) {
        const parent = block.parentElement
        if (!parent) continue

        const id = `mermaid-${Math.random().toString(36).slice(2, 9)}`
        const container = document.createElement('div')
        container.id = id
        container.className = 'mermaid my-4'

        try {
          const { svg } = await mermaid.render(id, block.textContent || '')
          container.innerHTML = svg
          parent.replaceWith(container)
        } catch (error) {
          // 記錄錯誤但保留原始程式碼區塊
          const errorMessage =
            error instanceof Error ? error.message : 'Unknown error'
          console.error('Mermaid rendering failed:', errorMessage)

          // 建立錯誤提示元素
          const errorContainer = document.createElement('div')
          errorContainer.className =
            'my-4 rounded-md border border-destructive/50 bg-destructive/10 p-4'
          errorContainer.innerHTML = `
            <p class="text-sm font-medium text-destructive">Mermaid 圖表渲染失敗</p>
            <p class="mt-1 text-xs text-muted-foreground">${errorMessage}</p>
          `

          // 在原始程式碼區塊後插入錯誤提示
          parent.insertAdjacentElement('afterend', errorContainer)

          newErrors.push({ id, message: errorMessage })
        }
      }

      if (newErrors.length > 0) {
        setErrors(newErrors)
      }
    }

    renderMermaid()
  }, [content])

  // 元件不渲染任何內容，僅處理 DOM
  return errors.length > 0 ? (
    <div className="sr-only" role="alert" aria-live="polite">
      {errors.length} 個 Mermaid 圖表渲染失敗
    </div>
  ) : null
}
