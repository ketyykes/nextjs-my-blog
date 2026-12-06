'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Skeleton } from '@/components/ui/skeleton'
import { CelestialIcon } from '@/components/icons'
import type { CelestialIconName } from '@/components/icons'
import { PageHeader } from '@/components/layout'

const AVATAR_URL = '/images/avatar-about.jpg'

interface PlanetMeaning {
  icon: CelestialIconName
  weekday: string
  planet: string
  latin: string
  meaning: string
}

/** 站名的兩顆星 */
const PLANETS: PlanetMeaning[] = [
  {
    icon: 'mercury',
    weekday: '水曜日',
    planet: '水星',
    latin: 'MERCURIUS',
    meaning: '心智活動與邏輯思維，對應寫程式時的思考過程。',
  },
  {
    icon: 'saturn',
    weekday: '土曜日',
    planet: '土星',
    latin: 'SATURNUS',
    meaning: '困難、壓力與磨練，對應一路上遇到的每個 BUG。',
  },
]

export function AboutContent() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="container mx-auto px-4 pb-16">
      <PageHeader
        latin="SOL"
        title="關於我"
        icon="sun"
        description="自我與起點"
      />

      <div className="mx-auto max-w-[760px] rounded-2xl border border-huang/20 bg-card/70 p-6 md:p-12">
        <div className="relative mb-10 overflow-hidden rounded-xl ring-1 ring-huang/30">
          {loading && <Skeleton className="aspect-[4/3] w-full rounded" />}
          <Image
            src={AVATAR_URL}
            alt="作者頭像"
            width={700}
            height={525}
            className={`w-full transition-all duration-700 ease-out hover:scale-105 ${
              loading ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={() => setLoading(false)}
          />
        </div>

        <p className="text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-loose">
          在日語當中，水曜日和土曜日分別代表星期三和星期六的意思，另外也分別代表水星和土星之意，在占星學當中水星象徵個人的心智活動及邏輯思維，土星則有隱含著困難、壓力、磨練等等的意思，而這個技術部落格呼應的就是邏輯思考，筆記這些過程也間接表示遇到程式上面的
          BUG。
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {PLANETS.map((planet) => (
            <div
              key={planet.latin}
              className="group flex gap-4 rounded-xl border border-huang/20 p-5 transition-colors duration-500 hover:border-zhu/60"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-huang/30 text-huang">
                <CelestialIcon
                  name={planet.icon}
                  strokeWidth={1.2}
                  className="size-7 transition-transform duration-700 group-hover:rotate-[18deg]"
                />
              </span>
              <div>
                <h2 className="font-serif text-lg font-bold">
                  {planet.weekday}・{planet.planet}
                </h2>
                <p className="mt-1 font-display text-[10px] tracking-[0.35em] text-huang">
                  {planet.latin}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {planet.meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
