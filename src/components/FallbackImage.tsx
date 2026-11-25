import { useState } from 'react'

interface Props {
  /** Nombre del archivo dentro de /public/images. */
  file: string
  alt: string
  className?: string
  placeholderClassName?: string
}

// Muestra /images/<file>; si el archivo aún no existe, un recuadro con su nombre
// para saber qué imagen falta. Usar key={file} si el archivo cambia en el mismo lugar.
export default function FallbackImage({ file, alt, className, placeholderClassName }: Props) {
  const [missing, setMissing] = useState(false)
  if (missing) {
    return (
      <div className={placeholderClassName} role="img" aria-label={alt}>
        <span>Imagen pendiente · {file}</span>
      </div>
    )
  }
  return (
    <img
      src={`/images/${encodeURIComponent(file)}`}
      alt={alt}
      className={className}
      onError={() => setMissing(true)}
    />
  )
}
