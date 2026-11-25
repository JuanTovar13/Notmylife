import { useEffect, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import FallbackImage from '../../components/FallbackImage'
import PoliceLogo from '../../components/PoliceLogo'
import './PoliceReport.css'

// Informe policial sobre la muerte de Mateo. La víctima nunca se identifica:
// para la policía es un N.N. El informe se divide en hojas (PAGES); se navega
// con los botones, los números o las flechas del teclado (?p=2 abre la hoja 2).
//
// FOTOGRAFÍAS: van en /public/images con el nombre indicado en <Evidence file=...>.
// Mientras no existan, se muestra un recuadro con el nombre del archivo.

const CASE_NO = 'NX-2026-10-4471'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="pr-field">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

// Fotografía de evidencia "pegada" a la hoja.
function Evidence({ n, file, caption, tilt = 0 }: { n: number; file: string; caption: string; tilt?: number }) {
  return (
    <figure className="pr-photo" style={{ rotate: `${tilt}deg` }}>
      <span className="pr-photo__tape" aria-hidden="true" />
      <FallbackImage file={file} alt={caption} className="pr-photo__img" placeholderClassName="pr-photo__ph" />
      <figcaption>
        <strong>Foto n.º {n}.</strong> {caption}
      </figcaption>
    </figure>
  )
}

// Ficha de necrodactilia: diez recuadros sin crestas papilares.
const FINGERS = ['Pulgar', 'Índice', 'Medio', 'Anular', 'Meñique']
function FingerprintCard() {
  return (
    <figure className="pr-prints">
      <p className="pr-prints__title">Ficha de necrodactilia · {CASE_NO}</p>
      {['Mano derecha', 'Mano izquierda'].map((hand) => (
        <div key={hand} className="pr-prints__row">
          <span className="pr-prints__hand">{hand}</span>
          {FINGERS.map((f) => (
            <div key={f} className="pr-prints__cell">
              <span className="pr-prints__blot" aria-hidden="true" />
              <span>{f}</span>
            </div>
          ))}
        </div>
      ))}
      <figcaption>
        Observación: impresiones sin crestas papilares en los diez dedos. <strong>Sin valor identificativo.</strong>
      </figcaption>
    </figure>
  )
}

// Fotogramas del sistema de cámaras: sin señal durante la franja del hecho.
const CAMERAS = ['CAM 01 · LOBBY', 'CAM 04 · ESCALERAS', 'CAM 07 · AZOTEA', 'CAM 02 · ACCESO']
function CameraStills() {
  return (
    <figure className="pr-cams">
      <div className="pr-cams__grid">
        {CAMERAS.map((c) => (
          <div key={c} className="pr-cams__tile">
            <span className="pr-cams__name">{c}</span>
            <span className="pr-cams__nosignal">SIN SEÑAL</span>
            <span className="pr-cams__time">19/10/26 · 21:00–23:30</span>
          </div>
        ))}
      </div>
      <figcaption>
        <strong>Anexo B.</strong> Impresión del registro de cámaras del Edificio Altamira. Sin imágenes entre las
        21:00 y las 23:30 h.
      </figcaption>
    </figure>
  )
}

// Los nombres de civiles se reservan: solo se registran las iniciales.
interface Interview {
  unit: string
  name: string
  text: string
}

const interviews: Interview[] = [
  { unit: '1401', name: 'H. Q.', text: 'Morador registrado, vive solo. Indica que dormía y no escuchó nada. No reconoce a la víctima.' },
  { unit: '1403', name: 'Familia V.', text: 'Cuatro moradores registrados, todos presentes. Ninguno escuchó nada ni reconoce a la víctima.' },
  {
    unit: '1406',
    name: 'G. M.',
    text: 'Moradora registrada, 67 años. No reconoce a la víctima. Sin que se le pregunte, comenta que el joven del 1407 "antes casi no salía, pero ahora se le ve muy bien, muy arreglado".',
  },
  {
    unit: '1407',
    name: 'M. R.',
    text: 'Morador registrado, 21 años, vive solo. Abre la puerta al primer llamado. Se muestra tranquilo y colaborador. Manifiesta no haber escuchado nada. No reconoce a la víctima.',
  },
  { unit: '1408', name: 'I. P.', text: 'Morador registrado. Escuchó "un golpe seco" cerca de las 22:30, pero no se asomó. No reconoce a la víctima.' },
  { unit: '101 – 1808', name: 'Resto del edificio', text: 'Ningún morador reconoce a la víctima ni reporta a un familiar o conocido desaparecido.' },
]

// ── Hojas del informe ─────────────────────────────────────────────────────────

const PAGES: { label: string; content: ReactNode }[] = [
  {
    label: 'Datos del hecho',
    content: (
      <>
        <h1 className="pr-title">Informe de inspección técnica a cadáver</h1>

        <dl className="pr-grid">
          <Field label="Caso n.º">{CASE_NO}</Field>
          <Field label="Fecha del informe">20 de octubre de 2026</Field>
          <Field label="Clasificación">Muerte por caída de altura · presunto suicidio</Field>
          <Field label="Estado">Archivado · víctima no identificada (N.N.)</Field>
        </dl>

        <section>
          <h2>1. Datos del hecho</h2>
          <dl className="pr-grid">
            <Field label="Aviso">19/10/2026, 22:41 h · vigilante nocturno del edificio</Field>
            <Field label="Llegada de la unidad">22:58 h</Field>
            <Field label="Lugar">Edificio Altamira, Calle 48 n.º 12-30, Ciudad Nexo. Zona común, costado oriental.</Field>
            <Field label="Hora estimada">Entre 22:00 y 23:00 h</Field>
          </dl>
          <p>
            El cuerpo se encuentra en la zona común del costado oriental del edificio. Por la
            posición y la trayectoria, se establece que la víctima se lanzó desde la azotea, por
            el muro perimetral de esa fachada. No hay testigos directos.
          </p>
          <Evidence
            n={1}
            file="informe-fachada.jpg"
            caption="Fachada oriental del Edificio Altamira. Al fondo, el borde de la azotea."
            tilt={-1.2}
          />
        </section>
      </>
    ),
  },
  {
    label: 'Descripción del cuerpo',
    content: (
      <section>
        <h2>2. Descripción del cuerpo</h2>
        <dl className="pr-grid">
          <Field label="Sexo">Masculino</Field>
          <Field label="Edad aparente">18 a 25 años</Field>
          <Field label="Complexión">Delgada, con signos de bajo peso y atrofia muscular</Field>
          <Field label="Cabello">Negro, abundante, desordenado</Field>
        </dl>

        <h3>Rostro</h3>
        <p>
          Ausencia total de rasgos faciales identificables. La superficie del rostro se presenta{' '}
          <strong>lisa y uniforme</strong>, sin ojos, nariz ni boca diferenciables. Medicina Legal
          descarta que esta condición corresponda a lesiones por el impacto, quemaduras o
          intervención de terceros, y no logra explicar su origen.
        </p>
        <p className="pr-note">Registro fotográfico del rostro reservado por orden de Medicina Legal.</p>

        <h3>Huellas dactilares</h3>
        <p>
          Las yemas de los diez dedos carecen de crestas papilares. No es posible realizar
          necrodactilia ni cotejo en el sistema de identificación.
        </p>
        <FingerprintCard />

        <h3>Otros métodos de identificación</h3>
        <ul>
          <li>Muestra de ADN: sin coincidencias en las bases de datos nacionales.</li>
          <li>Carta dental: sin coincidencias.</li>
          <li>Tatuajes, cicatrices o señales particulares: ninguna.</li>
          <li>Reportes de personas desaparecidas que coincidan: ninguno.</li>
        </ul>
      </section>
    ),
  },
  {
    label: 'Prendas y elementos',
    content: (
      <section>
        <h2>3. Prendas y elementos hallados</h2>
        <ul>
          <li>Camisa de manga larga, gris clara, arrugada, con las mangas recogidas.</li>
          <li>Pantalón jean azul, desgastado.</li>
          <li>Tenis de lona negros, con desgaste visible en las suelas.</li>
          <li>Anteojos de montura negra rectangular, fracturados, hallados a 3 m del cuerpo.</li>
          <li>Un audífono inalámbrico blanco. El segundo se halla en la azotea, junto al muro perimetral.</li>
        </ul>
        <p>
          <strong>No porta</strong> documentos de identidad, teléfono celular, billetera ni llaves.
        </p>
        <div className="pr-photos">
          <Evidence
            n={2}
            file="informe-anteojos.jpg"
            caption="Anteojos fracturados, a 3 m del cuerpo. Marcador de evidencia n.º 4."
            tilt={1.5}
          />
          <Evidence
            n={3}
            file="informe-audifono.jpg"
            caption="Audífono hallado en la azotea, junto al muro perimetral. Marcador n.º 7."
            tilt={-1}
          />
        </div>
      </section>
    ),
  },
  {
    label: 'Inspección del edificio',
    content: (
      <section>
        <h2>4. Inspección del edificio</h2>
        <p>
          El Edificio Altamira cuenta con 18 pisos y 144 apartamentos (8 por piso). Se verifica puerta por
          puerta con el administrador y el registro de residentes:{' '}
          <strong>los 144 apartamentos se encuentran ocupados</strong> y todos sus moradores
          registrados están presentes y fueron identificados.
        </p>
        <p>
          La azotea es de acceso común por la escalera de servicio. El libro de visitantes no
          registra ingresos después de las 20:15 h.
        </p>
        <p>
          Las cámaras del lobby, de las escaleras y de la azotea no registran imágenes entre las 21:00 y
          las 23:30 h. La empresa de seguridad lo atribuye a una{' '}
          <em>"actualización automática del software"</em> que nadie programó.
        </p>
        <CameraStills />
      </section>
    ),
  },
  {
    label: 'Entrevistas',
    content: (
      <section>
        <h2>5. Entrevistas a moradores</h2>
        <p>
          Entre las 23:20 h del 19/10 y las 02:10 h del 20/10 se entrevista a los moradores de los
          144 apartamentos. En cada caso se solicita el documento de identidad y se coteja con el
          registro de residentes de la administración: <strong>todos coinciden</strong>.
        </p>
        <p>
          Se transcriben las entrevistas del piso 14, donde un morador reporta haber escuchado el
          impacto, y el consolidado del resto del edificio. Los nombres de los moradores se
          reservan.
        </p>
        <ul className="pr-interviews">
          {interviews.map((i) => (
            <li key={i.unit}>
              <p className="pr-interviews__who">
                Apto. {i.unit} · {i.name}
              </p>
              <p>{i.text}</p>
            </li>
          ))}
        </ul>
      </section>
    ),
  },
  {
    label: 'Conclusiones',
    content: (
      <>
        <section>
          <h2>6. Conclusiones</h2>
          <p>
            Dado que la totalidad de los apartamentos se encuentra ocupada por sus moradores
            registrados, <strong>se descarta que la víctima residiera en el edificio</strong>. Se
            presume que ingresó sin ser registrado, aunque no se ha podido establecer cómo.
          </p>
          <p>
            No fue posible establecer la identidad de la víctima por ningún medio. El cuerpo se
            remite a Medicina Legal en calidad de <strong>N.N.</strong> Al no existir familiares
            que lo reclamen, se procederá conforme al protocolo de inhumación de cuerpos no
            identificados.
          </p>
          <p>
            El caso se vincula al registro de muertes de jóvenes en condiciones de aislamiento
            reportadas en Ciudad Nexo durante el presente año. Es el <strong>caso n.º 38</strong>{' '}
            con víctima no identificada.
          </p>
        </section>

        <footer className="pr-sign">
          <div>
            <span className="pr-sign__line" />
            <p>
              Investigador a cargo: Subintendente J. C.
            </p>
          </div>
          <div>
            <span className="pr-sign__line" />
            <p>
              Vo. Bo.: Comandante de Sección A. T.
            </p>
          </div>
        </footer>

        <div className="pr-seal-stamp" aria-hidden="true">
          <PoliceLogo size={110} />
        </div>
      </>
    ),
  },
]

export default function PoliceReport() {
  const [params, setParams] = useSearchParams()
  const total = PAGES.length
  const requested = Number(params.get('p'))
  const page = Number.isInteger(requested) && requested >= 1 && requested <= total ? requested : 1
  const current = PAGES[page - 1]

  const goTo = (p: number) => {
    if (p < 1 || p > total) return
    setParams({ p: String(p) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Flechas del teclado para pasar de hoja.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && page < total) setParams({ p: String(page + 1) })
      if (e.key === 'ArrowLeft' && page > 1) setParams({ p: String(page - 1) })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page, total, setParams])

  return (
    <div className="pr">
      <div className="pr-exit">
        <Link to="/universo">← Universo expandido</Link>
      </div>

      <article className="pr-doc" key={page}>
        {page === 1 && (
          <span className="pr-stamp" aria-hidden="true">
            Archivado
            <small>N.N.</small>
          </span>
        )}

        <header className={`pr-head${page === 1 ? ' pr-head--first' : ''}`}>
          <PoliceLogo className="pr-logo" size={page === 1 ? 72 : 52} />
          <div>
            <p className="pr-org">Policía Metropolitana de Ciudad Nexo</p>
            <p className="pr-sub">Unidad de Investigación Criminal · Sección Muertes Violentas</p>
            {page > 1 && <p className="pr-sub">Caso n.º {CASE_NO} · Continuación</p>}
          </div>
        </header>

        <div className="pr-page-body">{current.content}</div>

        <footer className="pr-page-foot">
          <span>Documento de uso interno · Prohibida su divulgación</span>
          <span>
            Hoja {page} de {total}
          </span>
        </footer>
      </article>

      <nav className="pr-pager" aria-label="Hojas del informe">
        <button type="button" onClick={() => goTo(page - 1)} disabled={page === 1}>
          ← Anterior
        </button>
        <ol>
          {PAGES.map((p, i) => (
            <li key={p.label}>
              <button
                type="button"
                className={i + 1 === page ? 'is-active' : ''}
                aria-current={i + 1 === page ? 'page' : undefined}
                title={p.label}
                onClick={() => goTo(i + 1)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => goTo(page + 1)} disabled={page === total}>
          Siguiente →
        </button>
      </nav>
      <p className="pr-pager__label">{current.label}</p>
    </div>
  )
}
