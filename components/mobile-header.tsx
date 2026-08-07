'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/lib/data'

export function MobileHeader({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  const current = navItems.findIndex((n) => n.id === active)
  const step = String(Math.max(current, 0) + 1).padStart(2, '0')

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background/85 px-5 py-3.5 backdrop-blur-md lg:hidden">
      <span className="font-display text-sm font-bold uppercase tracking-[0.2em]">
        Jardín Sonoro
      </span>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">
          <span className="text-primary">{step}</span> / 06
        </span>
        <button
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-border bg-background/98 backdrop-blur-md">
          <ul className="flex flex-col p-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-card"
                >
                  <item.icon className="h-[18px] w-[18px] text-primary" />
                  <span className="text-sm">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
