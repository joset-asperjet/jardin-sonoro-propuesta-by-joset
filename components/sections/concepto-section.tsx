export function ConceptoSection() {
  return (
    <section id="concepto">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            1. Concepto Central
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            La Escucha como Conexión
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              La presente propuesta busca transformar el jardín del Museo La Tertulia en un espacio donde el límite entre el paisaje físico y el imaginario se disuelven juntos.
            </p>
            <p>
              A través de una curaduría basada en producciones propias y selección de terceros, el set se desarrolla como un ejercicio de &ldquo;cine para el oído&rdquo;, donde el diseño sonoro y el foley (efectos de sonido) actúan como puentes narrativos entre la arquitectura del museo y el entorno natural de sus alrededores.
            </p>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-border shadow-xl lg:mt-2">
          <img
            src="/multimedia/images/museo-la-tertulia2.webp"
            alt="Museo La Tertulia"
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  )
}
