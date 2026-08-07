import { Mail, MapPin, MessageSquare } from 'lucide-react'

const socialLogos = [
  {
    label: 'Instagram',
    value: '@joset_snarewars',
    href: 'https://www.instagram.com/joset_snarewars/',
    logo: '/multimedia/social-media-logos/joset-presskit-2026-icon-instagram.png',
  },
  {
    label: 'SoundCloud',
    value: 'joset-audiofiles',
    href: 'https://soundcloud.com/joset-audiofiles',
    logo: '/multimedia/social-media-logos/joset-presskit-2026-icon-soundcloud.png',
  },
  {
    label: 'Spotify',
    value: 'Joset en Spotify',
    href: 'https://open.spotify.com/intl-es/artist/7azNr93FC2YfzzExpNI1Fp?nd=1&dlsi=78b9a8679ae145cc',
    logo: '/multimedia/social-media-logos/joset-presskit-2026-icon-spotify.png',
  },
  {
    label: 'Bandcamp',
    value: 'joset.bandcamp.com',
    href: 'https://joset.bandcamp.com/',
    logo: '/multimedia/social-media-logos/joset-presskit-2026-icon-bandcamp.png',
  },
  {
    label: 'Resident Advisor',
    value: 'Joset en RA',
    href: 'https://es.ra.co/dj/joset',
    logo: '/multimedia/social-media-logos/joset-presskit-2026-icon-resident-advisor.png',
  },
  {
    label: 'Beatport',
    value: 'Joset en Beatport',
    href: 'https://www.beatport.com/es/artist/joset/915614',
    logo: '/multimedia/social-media-logos/joset-presskit-2026-icon-beatport.png',
  },
  {
    label: 'Email',
    value: 'abletonuserid@gmail.com',
    href: 'mailto:abletonuserid@gmail.com',
    icon: Mail,
  },
  {
    label: 'Ubicación',
    value: 'Cali, Colombia',
    href: '#',
    icon: MapPin,
  },
]

export function RequerimientosSection() {
  return (
    <section id="requerimientos">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
        5. Contacto & Redes
      </p>
      <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Datos de Contacto
      </h2>

      <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-center">
        {/* Tarjeta izquierda: Datos de contacto y redes */}
        <div className="flex flex-col justify-between rounded-2xl border border-border bg-card/50 p-6 sm:p-8 shadow-xl">
          <div>
            <h3 className="font-display text-2xl font-semibold text-foreground">Joset</h3>
            <p className="mt-1 text-sm text-primary font-medium">Productor · DJ · Foley Artist</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Disponible para presentaciones, curadurías sonoras, residencias y proyectos que conecten arte, música y territorio.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-border/50 pt-6">
              {socialLogos.map((s) => (
                <a
                  key={s.label + s.value}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs sm:text-sm text-muted-foreground transition-colors hover:text-foreground group p-2 rounded-xl hover:bg-card border border-transparent hover:border-border"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20 group-hover:text-primary">
                    {s.logo ? (
                      <img
                        src={s.logo}
                        alt={s.label}
                        className="h-5 w-5 object-contain brightness-0 invert transition-transform group-hover:scale-110"
                      />
                    ) : s.icon ? (
                      <s.icon className="h-4 w-4" />
                    ) : null}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold text-foreground/80 leading-none">{s.label}</span>
                    <span className="block truncate text-xs text-muted-foreground mt-0.5">{s.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <a
            href="https://wa.me/573507482102"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01] cursor-pointer shadow-lg"
          >
            <svg
              className="h-4 w-4 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.461c-1.776 0-3.488-.475-4.992-1.378l-.358-.213-3.71.973.99-3.618-.234-.372a10.016 10.016 0 0 1-1.537-5.385C2.21 6.57 6.78 2 12.399 2 15.12 2 17.67 3.06 19.59 4.98a10.36 10.36 0 0 1 3.056 7.42c0 5.61-4.57 10.18-10.194 10.18" />
            </svg>
            Envíame un mensaje
          </a>
        </div>

        {/* Tarjeta derecha: Foto del artista y botón Presskit */}
        <div className="group relative overflow-hidden rounded-2xl border border-border shadow-xl flex flex-col justify-between">
          <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden">
            <img
              src="/multimedia/artist-photos/joset-presskit-2026-artist-photo.jpg"
              alt="Fotografía de Joset"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent flex flex-col justify-end p-6">
              <p className="font-display text-xl font-bold text-white">Joset</p>
              <p className="text-xs text-primary font-medium">Cali, Colombia</p>
            </div>
          </div>
          <a
            href="https://snarewarsradio.info/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-card/90 hover:bg-primary border-t border-border px-6 py-3.5 text-sm font-semibold text-foreground hover:text-primary-foreground transition-colors cursor-pointer"
          >
            Presskit
          </a>
        </div>
      </div>
    </section>
  )
}
