import { ArrowRight } from 'lucide-react'

interface HeroSectionProps {
  onNavigate: (id: string) => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative overflow-hidden rounded-none sm:rounded-3xl border-0 sm:border border-border">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/multimedia/images/hero.webp"
          alt="Jardín Sonoro"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative flex min-h-[calc(100dvh-80px)] flex-col justify-center gap-6 p-6 sm:p-10 lg:min-h-[640px] lg:flex-row lg:items-center lg:p-14 pt-24 pb-12 sm:py-10">
        <div className="max-w-2xl flex-1">
          <span className="inline-block rounded-full border border-primary/40 bg-primary/5 px-3.5 py-1 text-xs font-semibold tracking-wider text-primary backdrop-blur-sm">
            Propuesta Conceptual
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            Jardín<br className="hidden sm:inline" /> Sonoro:
          </h1>
          <p className="mt-4 font-display text-2xl font-medium text-primary sm:text-3xl">
            Laboratorio de Escucha y Encuentro
          </p>

          <div className="mt-8 space-y-3 text-[15px]">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">Postulante:</span> Joset
            </p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">Eje Temático:</span> Naturaleza y Paisaje / Experimentación
            </p>
          </div>

          <button
            onClick={() => onNavigate('concepto')}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] cursor-pointer"
          >
            Revisar propuesta <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <span className="absolute right-5 top-5 rounded-md border border-border bg-card/70 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur-sm">
        <span className="text-primary">01</span> / 06
      </span>
    </section>
  )
}
