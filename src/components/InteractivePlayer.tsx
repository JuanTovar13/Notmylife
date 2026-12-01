import { useEffect, useState } from 'react'
import { scenes, START_SCENE, type SceneId } from '../story'
import './InteractivePlayer.css'

// Retardo (en segundos) con que aparece la línea i de un mensaje final de n líneas.
const lineDelay = (i: number, n: number) => i * 1.2 + (i >= n - 1 ? 0.2 : 0)

export default function InteractivePlayer() {
  const [sceneId, setSceneId] = useState<SceneId>(START_SCENE)
  const [ended, setEnded] = useState(false)
  const [missing, setMissing] = useState(false)
  // Escena donde se tomó la última decisión, para poder volver a ella desde un final.
  const [lastChoice, setLastChoice] = useState<SceneId | null>(null)

  const scene = scenes[sceneId]
  const choices = scene.choices ?? []
  const hasChoices = choices.length > 0

  // Precargar los videos de las opciones para que el cambio sea inmediato.
  useEffect(() => {
    const links = (scene.choices ?? []).map(({ next }) => {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'video'
      link.href = scenes[next].src
      document.head.appendChild(link)
      return link
    })
    return () => links.forEach((l) => l.remove())
  }, [scene])

  // Cambiar de escena: el <video> se vuelve a montar (key={sceneId})
  // y las escenas posteriores a la primera arrancan solas (autoPlay).
  const goTo = (next: SceneId) => {
    setEnded(false)
    setMissing(false)
    setSceneId(next)
  }

  const choose = (next: SceneId) => {
    setLastChoice(sceneId)
    goTo(next)
  }

  const restart = () => {
    setLastChoice(null)
    goTo(START_SCENE)
  }

  // Volver a la última elección: se muestra directo la pantalla de opciones,
  // sin repetir el video (queda en pausa en su último cuadro).
  const backToChoice = () => {
    if (!lastChoice) return
    setMissing(false)
    setEnded(true)
    setSceneId(lastChoice)
  }

  return (
    <div className="player">
      <video
        key={sceneId}
        className={`player__video ${ended && hasChoices ? 'is-dimmed' : ''}`}
        src={scene.src}
        controls={!ended}
        playsInline
        preload="auto"
        autoPlay={sceneId !== START_SCENE && !ended}
        onLoadedMetadata={(e) => {
          if (ended) e.currentTarget.currentTime = e.currentTarget.duration
        }}
        onEnded={() => setEnded(true)}
        onError={() => setMissing(true)}
      />

      {missing && !ended && (
        <div className="player__placeholder">
          <p className="player__placeholder-title">{scene.title}</p>
          <p className="player__placeholder-text">
            Aún no hay video en <code>public{scene.src}</code>
          </p>
          <button className="player__ghost" onClick={() => setEnded(true)}>
            Simular fin de la escena
          </button>
        </div>
      )}

      {ended && hasChoices && (
        <div
          className={`player__overlay ${scene.background ? 'has-bg' : ''}`}
          style={
            scene.background
              ? { backgroundImage: `linear-gradient(rgba(5, 8, 12, 0.55), rgba(5, 8, 12, 0.55)), url(${scene.background})` }
              : undefined
          }
        >
          <p className="player__prompt">{scene.prompt}</p>
          <div className="player__choices">
            {choices.map((c) => (
              <button
                key={c.next}
                className="player__choice"
                onClick={() => choose(c.next)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {ended && !hasChoices && (
        <div className="player__overlay">
          {scene.endMessage ? (
            <div className="player__end-message">
              {scene.endMessage.map((line, i) => (
                // Cada línea aparece 1,2 s después de la anterior; la última, con una pausa extra.
                <p key={line} style={{ animationDelay: `${lineDelay(i, scene.endMessage!.length)}s` }}>
                  {line}
                </p>
              ))}
            </div>
          ) : (
            <p className="player__prompt">Fin</p>
          )}
          <div
            className="player__end-actions"
            style={
              scene.endMessage
                ? { animationDelay: `${lineDelay(scene.endMessage.length, scene.endMessage.length) + 0.6}s` }
                : undefined
            }
          >
            {lastChoice && (
              <button className="player__ghost" onClick={backToChoice}>
                ↺ Volver a la última elección
              </button>
            )}
            <button className="player__ghost" onClick={restart}>
              Volver a empezar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
