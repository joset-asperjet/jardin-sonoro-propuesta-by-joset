'use client'

import { navItems } from '@/lib/data'
import { cn } from '@/lib/utils'

interface BottomNavProps {
  active: string
  onNavigate: (id: string) => void
}

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden"
      role="navigation"
      aria-label="Navegación principal"
    >
      {/* Frosted glass backing */}
      <div className="mx-3 mb-3 overflow-hidden rounded-2xl border border-white/10 bg-background/80 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <ul className="flex items-stretch justify-between px-1 py-1">
          {navItems.map((item) => {
            const isActive = active === item.id
            const Icon = item.icon
            return (
              <li key={item.id} className="flex flex-1">
                <button
                  onClick={() => onNavigate(item.id)}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'group flex flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2.5 transition-all duration-200',
                    isActive
                      ? 'bg-primary/15 text-primary'
                      : 'text-muted-foreground hover:text-foreground/70',
                  )}
                >
                  <Icon
                    className={cn(
                      'h-[18px] w-[18px] transition-transform duration-200',
                      isActive ? 'scale-110' : 'group-hover:scale-105',
                    )}
                  />
                  <span className={cn(
                    'text-[10px] font-medium leading-none transition-colors duration-200',
                    isActive ? 'text-primary' : '',
                  )}>
                    {item.short}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
