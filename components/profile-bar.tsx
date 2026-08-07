import { AtSign, Mail, Cloud, Link2, ArrowLeft, ArrowRight } from 'lucide-react'
import { navItems } from '@/lib/data'

interface ProfileBarProps {
  onNavigate: (id: string) => void
  activeId: string
}

export function ProfileBar({ onNavigate, activeId }: ProfileBarProps) {
  const currentIndex = navItems.findIndex((n) => n.id === activeId)
  const prevItem = currentIndex > 0 ? navItems[currentIndex - 1] : null
  const nextItem = currentIndex < navItems.length - 1 ? navItems[currentIndex + 1] : null

  return (
    <footer className="mt-8 rounded-3xl border border-border bg-card/50 p-6 lg:p-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
        {/* Profile */}
        <div className="flex items-center gap-4">
          <img
            src="/images/avatar.png"
            alt="Retrato de Person (Joset)"
            className="h-16 w-16 shrink-0 rounded-full object-cover"
          />
          <div>
            <p className="font-display text-lg font-semibold">Joset</p>
            <p className="text-sm text-muted-foreground">Productor · DJ · Curador Sonoro</p>
            <p className="text-sm text-muted-foreground">Cali, Colombia</p>
          </div>
        </div>

        {/* Conversemos */}
        <div className="lg:border-l lg:border-border lg:pl-8">
          <p className="font-display text-lg font-semibold">Conversemos</p>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Estoy abierto a colaboraciones, residencias y proyectos que conecten arte, sonido y territorio.
          </p>
        </div>

        {/* Socials + nav */}
        <div className="flex flex-col justify-between gap-6 lg:items-end">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <Social icon={AtSign} label="@person.joset" />
            <Social icon={Mail} label="person.joset@gmail.com" />
            <Social icon={Cloud} label="soundcloud.com/personjoset" />
            <Social icon={Link2} label="linktr.ee/personjoset" />
          </div>

          <div className="flex items-center gap-3">
            {prevItem && (
              <button
                onClick={() => onNavigate(prevItem.id)}
                aria-label={`Ir a ${prevItem.label}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-card"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            {nextItem && (
              <button
                onClick={() => onNavigate(nextItem.id)}
                aria-label={`Ir a ${nextItem.label}`}
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                Siguiente <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}

function Social({ icon: Icon, label }: { icon: typeof AtSign; label: string }) {
  return (
    <a href="#" className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
      <Icon className="h-4 w-4 shrink-0 text-primary" />
      <span className="truncate">{label}</span>
    </a>
  )
}
