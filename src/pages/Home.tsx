import { useData } from '../context/DataContext'

function Home() {
  const { breaking, noticias } = useData()

  const breakingTexto = breaking
    .filter(b => b.activo)
    .sort((a, b) => a.orden - b.orden)
    .map(b => b.texto)
    .join('  ·  ')

  const noticiaPrincipal = noticias.find(n => n.seccion === 'principal' && n.activo)
  const destacadas = noticias.filter(n => n.destacada && n.activo && n.seccion !== 'principal')

  return (
    <main>
      {/* MASTHEAD */}
      <div className="masthead">
        <h1 className="masthead__title">
          <span className="palabra-1">Ultra</span>
          <span className="palabra-2">Mendoza</span>
        </h1>
        <div className="masthead__divider"></div>
        <div className="masthead__meta">
          <span>{new Date().toLocaleDateString('es-AR', {
            weekday: 'long', year: 'numeric',
            month: 'long', day: 'numeric'
          })}</span>
          <span>El diario digital de Cuyo</span>
        </div>
      </div>

      {/* BREAKING NEWS */}
      <div className="breaking-bar">
        <div className="breaking-bar__inner">
          <span className="breaking-bar__tag">Último momento</span>
          <div className="breaking-bar__ticker">
            <span className="breaking-bar__text">{breakingTexto}</span>
          </div>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="container">

        {/* NOTICIA PRINCIPAL */}
        {noticiaPrincipal && (
          <div className="grid-main" style={{ marginTop: '2rem' }}>
            <div className="grid-main__content">
              <a href={noticiaPrincipal.href} className="card card--hero">
                <div className="card__img card__img--hero">
                  <img
                    src={noticiaPrincipal.imagen}
                    alt={noticiaPrincipal.titulo}
                    onError={e => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
                <div className="card__body">
                  <div className="card__chip">
                    <span className={`chip ${noticiaPrincipal.chip_clase}`}>
                      {noticiaPrincipal.chip_clase.replace('chip--', '')}
                    </span>
                  </div>
                  <h2 className="card__title">{noticiaPrincipal.titulo}</h2>
                  <p className="card__snippet">{noticiaPrincipal.bajada}</p>
                  <div className="card__meta">
                    <span>{noticiaPrincipal.autor}</span>
                    <span className="meta-sep">·</span>
                    <span>{noticiaPrincipal.fecha}</span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        )}

        {/* DESTACADOS */}
        <section className="section">
          <div className="section-heading">
            <h2>Destacados de Mendoza</h2>
          </div>
          <div className="grid-section">
            {destacadas.map(n => (
              <a key={n.id} href={n.href} className="card card--destacado">
                <div className="card__img">
                  <img
                    src={n.imagen}
                    alt={n.titulo}
                    onError={e => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
                <div className="card__body">
                  <div className="card__chip">
                    <span className={`chip ${n.chip_clase}`}>
                      {n.chip_clase.replace('chip--', '')}
                    </span>
                  </div>
                  <h3 className="card__title">{n.titulo}</h3>
                  <div className="card__meta">
                    <span>{n.fecha}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

      </div>
    </main>
  )
}

export default Home