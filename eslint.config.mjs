import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // react-hooks v7 的 React Compiler 規則（purity / immutability）
    // 與 @react-three/fiber 的 useFrame 逐幀 mutation、
    // useMemo 隨機產生粒子位置等 3D 常見寫法不相容，對 3D 元件停用
    files: ['src/components/home/star-field.tsx'],
    rules: {
      'react-hooks/immutability': 'off',
      'react-hooks/purity': 'off',
    },
  },
  globalIgnores([
    // eslint-config-next 預設忽略
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // 專案產出物
    '.content-collections/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
  ]),
])

export default eslintConfig
