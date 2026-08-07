export function PlaylistSection() {
  return (
    <section id="playlist">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
        3. Playlist de Referencia
      </p>
      <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Atmósfera Sonora
      </h2>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        Lista de reproducción curada en Spotify que representa la atmósfera sonora y la línea
        conceptual propuesta para el Jardín Sonoro.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr] lg:items-center">
        {/* Imagen de la playlist a la izquierda */}
        <div className="group relative overflow-hidden rounded-2xl border border-border shadow-xl h-[360px] sm:h-[420px] lg:h-[450px]">
          <img
            src="/multimedia/images/cover-spotifty.webp"
            alt="Portada de la playlist Jardín Sonoro"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent flex flex-col justify-end p-6">
            <span className="font-display text-2xl font-bold uppercase leading-tight tracking-[0.15em] text-white">
              Jardín<br />Sonoro
            </span>
            <span className="mt-1 text-xs text-primary font-medium">Laboratorio de Escucha · Curaduría por Joset</span>
          </div>
        </div>

        {/* Reproductor de Spotify a la derecha */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card/40 p-2 sm:p-3 shadow-xl h-[380px] sm:h-[420px] lg:h-[450px]">
          <iframe
            style={{ borderRadius: '12px' }}
            src="https://open.spotify.com/embed/playlist/6Yr0cziQ7gHCdlezf4GMNu?utm_source=generator&theme=0"
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            allow="encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            tabIndex={-1}
            title="Spotify Playlist"
            className="w-full h-full pointer-events-auto"
          />
        </div>
      </div>
    </section>
  )
}
