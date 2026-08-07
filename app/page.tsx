'use client'

import { useState, useCallback } from 'react'
import { Sidebar } from '@/components/sidebar'
import { BottomNav } from '@/components/bottom-nav'
import { HeroSection } from '@/components/sections/hero-section'
import { ConceptoSection } from '@/components/sections/concepto-section'
import { NarrativaSection } from '@/components/sections/narrativa-section'
import { PlaylistSection } from '@/components/sections/playlist-section'
import { DjSection } from '@/components/sections/dj-section'
import { RequerimientosSection } from '@/components/sections/requerimientos-section'
import { ProfileBar } from '@/components/profile-bar'
import { navItems } from '@/lib/data'

const sectionIds = navItems.map((n) => n.id)

export default function Page() {
  const [active, setActive] = useState('inicio')

  const navigate = useCallback((id: string) => {
    if (sectionIds.includes(id)) setActive(id)
  }, [])

  return (
    <div className="app-shell">
      <Sidebar active={active} onNavigate={navigate} />

      <main className="app-main">
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`app-panel${active === item.id ? ' app-panel--active' : ''}`}
            aria-hidden={active !== item.id}
          >
            <div className={item.id === 'inicio' ? 'app-panel-inner !p-0 sm:!p-6 lg:!p-10' : 'app-panel-inner'}>
              {item.id === 'inicio' && <HeroSection onNavigate={navigate} />}
              {item.id === 'concepto' && active === 'concepto' && <ConceptoSection />}
              {item.id === 'narrativa' && active === 'narrativa' && <NarrativaSection />}
              {item.id === 'playlist' && active === 'playlist' && <PlaylistSection />}
              {item.id === 'dj' && active === 'dj' && <DjSection />}
              {item.id === 'requerimientos' && active === 'requerimientos' && <RequerimientosSection />}
            </div>
          </div>
        ))}
      </main>

      <BottomNav active={active} onNavigate={navigate} />
    </div>
  )
}
