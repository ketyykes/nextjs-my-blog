import type { CelestialIconName } from './celestial-icon'

/** 曜日對應的天體（索引同 Date#getDay / dayjs#day，0 為星期日） */
export const WEEKDAY_ICONS: CelestialIconName[] = [
  'sun',
  'moon',
  'mars',
  'mercury',
  'jupiter',
  'venus',
  'saturn',
]

/** 曜日的漢字（日、月、火、水、木、金、土） */
export const WEEKDAY_KANJI = ['日', '月', '火', '水', '木', '金', '土']
