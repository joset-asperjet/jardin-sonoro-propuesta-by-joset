'use client'

import { navItems } from '@/lib/data'
import { cn } from '@/lib/utils'

interface SidebarProps {
  active: string
  onNavigate: (id: string) => void
}

export function Sidebar({ active, onNavigate }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[248px] flex-col border-r border-sidebar-border bg-sidebar px-5 py-5 lg:flex overflow-y-auto scrollbar-none">
      <button
        onClick={() => onNavigate('inicio')}
        className="mb-5 block px-2 text-left shrink-0"
      >
        <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary backdrop-blur-sm">
          Propuesta Artística
        </span>
        <span className="mt-2.5 block font-display text-xl font-bold leading-tight text-foreground">
          Jardín Sonoro
        </span>
        <div className="mt-2 flex items-center gap-3 opacity-90 transition-opacity hover:opacity-100">
          <img
            src="/multimedia/logo-artist/logo-museo-la-tertulia.png"
            alt="Logo Museo La Tertulia"
            className="h-5 w-auto object-contain brightness-0 invert"
          />
          <span className="text-xs text-muted-foreground/60">|</span>
          <img
            src="/multimedia/logo-artist/joset-presskit-logo.png"
            alt="Logo Joset Presskit"
            className="h-8 w-auto object-contain brightness-0 invert"
          />
        </div>
      </button>

      <nav className="flex-1">
        <ul className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'group flex w-full items-center rounded-lg px-3 py-2 transition-all duration-200',
                    isActive
                      ? 'border border-primary/30 bg-primary/10'
                      : 'border border-transparent hover:bg-sidebar-accent',
                  )}
                >
                  <span className="min-w-0 text-left">
                    {item.num && (
                      <span className="block text-[11px] font-medium tracking-wide text-muted-foreground">
                        {item.num}
                      </span>
                    )}
                    <span
                      className={cn(
                        'block text-sm leading-tight',
                        isActive ? 'font-semibold text-foreground' : 'text-foreground/90',
                      )}
                    >
                      {item.label}
                    </span>
                    {!item.num && (
                      <span className="block text-xs text-muted-foreground">{item.sub}</span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-3 shrink-0 rounded-lg border border-sidebar-border bg-sidebar-accent/30 px-3.5 py-2.5 text-left">
        <span className="block text-xs font-semibold text-foreground/90">
          Desarrollado por{' '}
          <a
            href="https://josetportfolio-delta.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline-offset-4 hover:underline cursor-pointer"
          >
            Joset
          </a>
        </span>
        <span className="block text-[11px] font-medium text-muted-foreground mt-0.5">08.07.2026</span>
      </div>
    </aside>
  )
}
