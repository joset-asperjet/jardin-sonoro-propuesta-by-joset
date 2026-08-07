'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play, Pause, SkipBack, SkipForward, ArrowRight } from 'lucide-react'
import { Waveform } from './waveform'

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="w-full rounded-2xl border border-border bg-card/80 p-5 backdrop-blur-md shadow-2xl shadow-black/40">
      <div className="flex items-center gap-4">
        <Image
          src="/images/aquatic.png"
          alt="Portada de la pista Aquatic"
          width={56}
          height={56}
          className="h-14 w-14 rounded-lg object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg font-semibold leading-tight">Aquatic</p>
          <p className="truncate text-sm text-muted-foreground">Person (Joset)</p>
          <p className="text-xs text-muted-foreground">06:42</p>
        </div>
      </div>

      <div className="mt-4 text-primary">
        <Waveform playing={playing} bars={36} className="h-9 w-full justify-between" />
      </div>

      <div className="mt-4 flex items-center justify-center gap-6">
        <button aria-label="Anterior" className="text-muted-foreground transition-colors hover:text-foreground">
          <SkipBack className="h-5 w-5 fill-current" />
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pausar' : 'Reproducir'}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
        >
          {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 translate-x-[1px] fill-current" />}
        </button>
        <button aria-label="Siguiente" className="text-muted-foreground transition-colors hover:text-foreground">
          <SkipForward className="h-5 w-5 fill-current" />
        </button>
      </div>

      <div className="mt-4 border-t border-border pt-3">
        <a href="#narrativa" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          Ver catálogo completo <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}
