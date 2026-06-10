import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer-logo">
              <span className="palabra-1">Ultra</span>
              <span className="palabra-2">Mendoza</span>
            </Link>
            <p className="footer-desc">
              El diario digital de referencia de Mendoza y la región de Cuyo.
              Periodismo independiente, verificado y cercano a la gente.
            </p>
          </div>
          <div className="footer__col">
            <h4>Secciones</h4>
            <ul>
              <li><Link to="/sociedad">Sociedad</Link></li>
              <li><Link to="/deporte">Deporte</Link></li>
              <li><Link to="/mundo">Mundo</Link></li>
              <li><Link to="/policiales">Policiales</Link></li>
              <li><Link to="/economia">Economía</Link></li>
              <li><Link to="/turismo">Turismo</Link></li>
              <li><Link to="/tecnologia">Tecnología</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>El diario</h4>
            <ul>
              <li><Link to="#">Sobre nosotros</Link></li>
              <li><Link to="#">Contacto</Link></li>
              <li><Link to="/lo-que-dice-la-gente">Lo que dice la gente</Link></li>
              <li><Link to="/virales">🔥 Videos virales</Link></li>
              <li><Link to="/playsports">▶ Playsports Stream</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Ultra Mendoza S.A. Todos los derechos reservados.
          </p>
          <ul className="footer__legal">
            <li><Link to="#">Términos</Link></li>
            <li><Link to="#">Privacidad</Link></li>
            <li><Link to="#">Cookies</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer