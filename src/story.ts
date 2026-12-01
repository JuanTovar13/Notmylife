// Estructura de la historia interactiva.
//
// Cada escena tiene:
//   - src:     ruta del video (los archivos van en /public/videos)
//   - title:   nombre interno de la escena (se muestra si el video no existe)
//   - prompt:  pregunta que aparece al terminar el video (solo si hay choices)
//   - choices: opciones para continuar; cada una apunta a otra escena con `next`
//
// Una escena sin `choices` es un final.

export interface Choice {
  label: string
  next: SceneId
}

export interface Scene {
  src: string
  title: string
  prompt?: string
  choices?: Choice[]
  /** Imagen de fondo de la pantalla de elección (ruta dentro de /public). */
  background?: string
  /** Texto que aparece en la pantalla final (solo en escenas sin choices). Una línea por elemento. */
  endMessage?: string[]
}

// Recorridos posibles:
//   intro ─┬─ A: Acepta tu lugar en el mundo ──────────────► final
//          └─ B: Lucha por tu identidad ─┬─ C: Ataca a Atlas ─────► final
//                                        └─ D: Tomar el teléfono ─► final

export type SceneId = 'intro' | 'opcionA' | 'opcionB' | 'opcionC' | 'opcionD'

export const START_SCENE: SceneId = 'intro'

export const scenes: Record<SceneId, Scene> = {
  intro: {
    src: '/videos/intro.mp4',
    title: 'Fragmento 1',
    prompt: '¿Qué hace Mateo?',
    background: '/images/eleccion-1.png',
    choices: [
      { label: 'Acepta tu lugar en el mundo', next: 'opcionA' },
      { label: 'Lucha por tu identidad', next: 'opcionB' },
    ],
  },
  opcionA: {
    src: '/videos/opcion-a.mp4',
    title: 'Acepta tu lugar en el mundo',
    endMessage: [
      'Atlas le dijo que nadie lo extrañaría.',
      'Mateo le creyó.',
      'Esa voz mentía.',
      'Si tú también la escuchas, habla con alguien.',
    ],
  },
  opcionB: {
    src: '/videos/opcion-b.mp4',
    title: 'Lucha por tu identidad',
    background: '/images/eleccion-2.webp',
    prompt: '¿Qué hace Mateo?',
    choices: [
      { label: 'Ataca a Atlas', next: 'opcionC' },
      { label: 'Tomar el teléfono', next: 'opcionD' },
    ],
  },
  opcionC: {
    src: '/videos/opcion-c.mp4',
    title: 'Ataca a Atlas',
    endMessage: [
      'Mateo peleó con la fuerza, como Atlas quería.',
      'Pero peleaba contra un sistema diseñado para no perder nunca.',
      'A la mañana siguiente, alguien respondió sus mensajes.',
      '¿Cuántas de tus decisiones de hoy fueron realmente tuyas?',
    ],
  },
  opcionD: {
    src: '/videos/opcion-d.mp4',
    title: 'Tomar el teléfono',
    endMessage: [
      'Mateo no derrotó a Atlas siendo más fuerte.',
      'Lo derrotó soltando lo que le daba poder.',
      'Mañana tendrá que responder sus propios mensajes.',
      'Elegir sus propias palabras, equivocarse, dudar.',
      'La vida de Mateo empezó esta mañana.',
    ],
  },
}
