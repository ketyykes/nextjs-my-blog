import { PhotoAlbum } from '@/components/photo'
import { PageHeader } from '@/components/layout'

export const metadata = {
  title: '攝影集',
  description: '水土曜來了的攝影作品集',
}

export default function PhotoPage() {
  return (
    <div className="pb-8">
      <PageHeader
        latin="LUNA"
        title="攝影集"
        icon="moon"
        description="月亮反射太陽的光，相機留下光的記憶"
      />
      <PhotoAlbum />
    </div>
  )
}
