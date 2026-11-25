import { useId } from 'react'

// Emblema de la Policía Metropolitana de Ciudad Nexo.
// Usa currentColor: toma el color del texto donde se ponga (tinta, sello, etc.).

interface Props {
  className?: string
  size?: number
}

export default function PoliceLogo({ className, size = 64 }: Props) {
  // Ids únicos por instancia (los <path> del texto y el recorte se referencian por id).
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const top = `pm-top-${uid}`
  const bottom = `pm-bottom-${uid}`
  const shield = `pm-shield-${uid}`

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Emblema de la Policía Metropolitana de Ciudad Nexo"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        {/* Arco superior (sentido horario) y arco inferior (antihorario) para el texto. */}
        <path id={top} d="M 22 100 A 78 78 0 0 1 178 100" />
        <path id={bottom} d="M 12 100 A 88 88 0 0 0 188 100" />
        <clipPath id={shield}>
          <path d="M100 50 L134 61 L134 100 C134 125 118 141 100 150 C82 141 66 125 66 100 L66 61 Z" />
        </clipPath>
      </defs>

      {/* Anillos */}
      <circle cx="100" cy="100" r="97" strokeWidth="3" />
      <circle cx="100" cy="100" r="92" strokeWidth="1" />
      <circle cx="100" cy="100" r="70" strokeWidth="2" />

      {/* Texto del anillo */}
      <g fill="currentColor" stroke="none" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700">
        <text fontSize="13.5" letterSpacing="1.6">
          <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">
            POLICÍA METROPOLITANA
          </textPath>
        </text>
        <text fontSize="13.5" letterSpacing="3">
          <textPath href={`#${bottom}`} startOffset="50%" textAnchor="middle">
            CIUDAD NEXO
          </textPath>
        </text>
        {/* Estrellas separadoras a los lados */}
        <path d="M14 100 l3 -2.2 l-1.2 3.5 l3 2.1 h-3.7 l-1.1 3.5 l-1.1 -3.5 h-3.7 l3 -2.1 l-1.2 -3.5 z" transform="translate(-1 -3)" />
        <path d="M186 100 l3 -2.2 l-1.2 3.5 l3 2.1 h-3.7 l-1.1 3.5 l-1.1 -3.5 h-3.7 l3 -2.1 l-1.2 -3.5 z" transform="translate(-1 -3)" />
      </g>

      {/* Escudo con el perfil de la ciudad */}
      <path
        d="M100 50 L134 61 L134 100 C134 125 118 141 100 150 C82 141 66 125 66 100 L66 61 Z"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <g clipPath={`url(#${shield})`} fill="currentColor" stroke="none">
        <rect x="66" y="118" width="70" height="40" />
        <rect x="70" y="104" width="9" height="16" />
        <rect x="81" y="92" width="10" height="28" />
        <rect x="93" y="80" width="14" height="40" />
        <rect x="98.5" y="72" width="3" height="10" />
        <rect x="109" y="96" width="10" height="24" />
        <rect x="121" y="106" width="9" height="14" />
      </g>
      {/* Ventanas encendidas: una sola, en la torre central */}
      <rect x="97" y="88" width="3" height="3" fill="var(--pm-window, #ecebe4)" stroke="none" />

      {/* Estrella superior */}
      <path
        d="M100 58 l2.9 6 6.6 .9 -4.8 4.6 1.2 6.5 -5.9 -3.1 -5.9 3.1 1.2 -6.5 -4.8 -4.6 6.6 -.9 z"
        fill="currentColor"
        stroke="none"
      />

      {/* Sigla */}
      <text
        x="100"
        y="141"
        fill="var(--pm-window, #ecebe4)"
        stroke="none"
        fontFamily="Georgia, serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="2"
        textAnchor="middle"
      >
        PMCN
      </text>
    </svg>
  )
}
