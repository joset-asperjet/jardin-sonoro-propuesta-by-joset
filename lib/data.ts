import {
  Activity,
  Disc3,
  Music2,
  ListMusic,
  UserRound,
  Settings2,
  Mail,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  id: string
  num: string
  label: string
  sub: string
  short: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { id: 'inicio', num: '', label: 'Inicio', sub: 'Propuesta General', short: 'Inicio', icon: Activity },
  { id: 'concepto', num: '01', label: 'Concepto Central', sub: 'La Escucha como Conexión', short: 'Concepto', icon: Disc3 },
  { id: 'narrativa', num: '02', label: 'Narrativa Musical', sub: 'Catálogo de Obras', short: 'Obras', icon: Music2 },
  { id: 'playlist', num: '03', label: 'Playlist de Referencia', sub: 'Atmósfera Sonora', short: 'Playlist', icon: ListMusic },
  { id: 'dj', num: '04', label: 'Mi Rol como Artista', sub: 'Agente de Mediación', short: 'Perfil', icon: UserRound },
  { id: 'requerimientos', num: '05', label: 'Datos de Contacto', sub: 'Técnicos y Contacto', short: 'Contacto', icon: Settings2 },
]

export const contactItem = { id: 'contacto', label: 'Contacto', sub: 'Información y Redes', icon: Mail }

export type Work = {
  num: string
  title: string
  category: string
  desc: string
  duration: string
  image: string
  audio: string
}

export const works: Work[] = [
  {
    num: '01',
    title: 'Aquatic',
    category: 'Investigación Hidro-sónica',
    desc: 'Una deconstrucción de la acústica del agua que trasciende lo material y explora la resonancia de lo sumergido.',
    duration: '06:42',
    image: '/multimedia/preview-tracks/joset-digital-presskit-aquatic-code-music-label.jpg',
    audio: '/multimedia/preview-tracks/joset,monroe-ramirez-aquatic.mp3',
  },
  {
    num: '02',
    title: 'Nessie Laments',
    category: 'Criptozoología y Mitopoeia',
    desc: 'El agua como entidad narrativa. Capas de ítalo disco y grabaciones de campo que materializan la memoria colectiva.',
    duration: '07:15',
    image: '/multimedia/preview-tracks/joset-digital-presskit-nessie-laments.jpg',
    audio: '/multimedia/preview-tracks/joset-nessie-laments.mp3',
  },
  {
    num: '03',
    title: "Cooper's Theremin",
    category: 'Arqueología de la Cultura Pop',
    desc: 'Una indagación técnica sobre la nostalgia y el imaginario de la ciencia ficción a través de la onda electrónica.',
    duration: '05:28',
    image: '/multimedia/preview-tracks/joset-digital-presskit-coopers-theremin-code-music-label.jpg',
    audio: "/multimedia/preview-tracks/joset-coopers-theremin.mp3",
  },
  {
    num: '04',
    title: 'Push Button Kitty',
    category: 'Jocosidad & Sintetizadores',
    desc: 'Un juego sonoro rítmico y electrizante cargado de textura lúdica e influencias de banda sonora de videojuegos.',
    duration: '05:12',
    image: '/multimedia/preview-tracks/joset-digital-presskit-push-button-kitty.jpg',
    audio: '/multimedia/preview-tracks/joset-push-button-kitty.mp3',
  },
]

export const socials = [
  { label: '@person.joset', href: '#', icon: 'instagram' },
  { label: 'person.joset@gmail.com', href: '#', icon: 'mail' },
  { label: 'soundcloud.com/personjoset', href: '#', icon: 'cloud' },
  { label: 'linktr.ee/personjoset', href: '#', icon: 'link' },
]
