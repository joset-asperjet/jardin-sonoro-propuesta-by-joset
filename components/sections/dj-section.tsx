

export function DjSection() {
  return (
    <section id="dj">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            4. Agente de Mediación
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Mi Rol como Artista
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Como artista residente en Cali, entiendo el jardín no solo como un lugar de paso, sino como un laboratorio vivo de identidad sonora.
            </p>
            <p>
              Mi rol principal es mediar entre el paisaje, la arquitectura del espacio y las personas, generando un punto de encuentro donde la escucha activa sea la verdadera protagonista.
            </p>
            <p>
              Respaldado por más de 10 años de trayectoria activa como DJ y productor, junto a una formación especializada como diseñador de efectos de sonido para cine y videojuegos, integro herramientas narrativas y de diseño sonoro para transformar la atmósfera en un viaje inmersivo y memorable.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border shadow-xl lg:mt-2">
          <img
            src="/multimedia/artist-photos/joset-digital-presskit-2026-performance-photo.webp"
            alt="Joset Performance"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
