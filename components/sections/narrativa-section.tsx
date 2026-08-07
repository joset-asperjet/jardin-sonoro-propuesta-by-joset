'use client'

import { useState, useRef } from 'react'
import { Play, Pause } from 'lucide-react'
import { works } from '@/lib/data'

export function NarrativaSection() {
  const [playingTitle, setPlayingTitle] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const togglePlay = (title: string, audioSrc: string) => {
    if (playingTitle === title) {
      audioRef.current?.pause()
      setPlayingTitle(null)
    } else {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      const newAudio = new Audio(audioSrc)
      audioRef.current = newAudio
      newAudio.play().catch(() => {})
      newAudio.onended = () => setPlayingTitle(null)
      setPlayingTitle(title)
    }
  }

  return (
    <section id="narrativa">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
        2. Narrativa Musical y Curaduría de Obra
      </p>
      <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Catálogo de Obras Propias
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
        A través de este catálogo, busco demostrar mi capacidad conceptual para estructurar tracks capaces de dialogar, interpretar y leer las atmósferas de diferentes espacios, como en este, el jardín, transformando el entorno en una experiencia sonora inmersiva, con dotes de videojuego, cine y algo de jocosidad.
      </p>

      <div className="mt-8 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {works.map((w) => {
          const isPlaying = playingTitle === w.title
          return (
            <article
              key={w.num}
              className="group flex flex-row sm:flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-border bg-card/50 transition-colors hover:border-primary/40 p-2.5 sm:p-0 gap-3 sm:gap-0"
            >
              {/* Imagen y botón de play */}
              <div className="relative h-24 w-24 shrink-0 sm:h-auto sm:w-full">
                <img
                  src={w.image}
                  alt={`Portada de ${w.title}`}
                  className="h-full w-full rounded-lg sm:rounded-none sm:aspect-square object-cover"
                />
                <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <button
                  onClick={() => togglePlay(w.title, w.audio)}
                  aria-label={isPlaying ? `Pausar ${w.title}` : `Reproducir ${w.title}`}
                  className="absolute bottom-1.5 left-1.5 sm:bottom-3 sm:left-3 flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 translate-x-[0.5px] sm:translate-x-[1px] fill-current" />
                  )}
                </button>
                <span className="hidden sm:block absolute right-3 top-3 font-display text-xl font-bold text-primary/90 rounded-md bg-background/60 px-2 py-0.5 backdrop-blur-sm">
                  {w.num}
                </span>
              </div>

              {/* Información del track */}
              <div className="flex flex-1 flex-col justify-between sm:p-4">
                <div>
                  <div className="flex items-center justify-between sm:block">
                    <h3 className="font-display text-base sm:text-lg font-semibold leading-tight">{w.title}</h3>
                    <span className="sm:hidden text-xs font-bold text-primary/90 bg-primary/10 px-2 py-0.5 rounded">
                      {w.num}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-primary">{w.category}</p>
                  <p className="mt-1 sm:mt-2.5 line-clamp-2 sm:line-clamp-none text-[11px] sm:text-xs leading-relaxed text-muted-foreground">
                    {w.desc}
                  </p>
                </div>
                <div className="mt-2 sm:mt-3 flex items-center justify-between text-[10px] sm:text-[11px] text-muted-foreground sm:pt-2 sm:border-t sm:border-border/40">
                  <span>{w.duration}</span>
                  {isPlaying && <span className="text-primary font-semibold animate-pulse">Reproduciendo...</span>}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
