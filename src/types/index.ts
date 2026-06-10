// ── SECCIONES ────────────────────────────────────────────────
export type SeccionNoticia =
  | 'principal'
  | 'sociedad'
  | 'deporte'
  | 'mundo'
  | 'policiales'
  | 'economia'
  | 'turismo'
  | 'tecnologia'

// ── CHIP DE CATEGORÍA ─────────────────────────────────────────
export type ChipClase =
  | 'chip--politica'
  | 'chip--economia'
  | 'chip--deporte'
  | 'chip--sociedad'
  | 'chip--mundo'
  | 'chip--policiales'
  | 'chip--turismo'
  | 'chip--tecnologia'

// ── NOTICIA ───────────────────────────────────────────────────
export interface Noticia {
  id:         string
  seccion:    SeccionNoticia
  chip_clase: ChipClase
  titulo:     string
  bajada:     string
  imagen:     string
  autor:      string
  fecha:      string
  href:       string
  destacada:  boolean
  activo:     boolean
}

// ── BREAKING NEWS ─────────────────────────────────────────────
export interface BreakingNews {
  id:     string
  texto:  string
  href:   string
  orden:  number
  activo: boolean
}

// ── VIRAL ─────────────────────────────────────────────────────
export type DiaSemana =
  | 'lunes'
  | 'martes'
  | 'miercoles'
  | 'jueves'
  | 'viernes'

export interface Viral {
  id:            string
  dia:           DiaSemana
  dia_label:     string
  titulo:        string
  descripcion:   string
  archivo_video: string
  imagen_thumb:  string
  activo:        boolean
}

// ── TEMA ENCUESTA ─────────────────────────────────────────────
export interface TemaEncuesta {
  id:              string
  texto:           string
  votos_iniciales: number
  activo:          boolean
  orden:           number
}

// ── BASE DE DATOS ─────────────────────────────────────────────
export interface Database {
  noticias:  Noticia[]
  breaking:  BreakingNews[]
  virales:   Viral[]
  encuesta:  TemaEncuesta[]
}