import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header>
      <nav className="navbar">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <span className="palabra-1">Ultra</span>
            <span className="palabra-2">Mendoza</span>
          </Link>
          <ul className="navbar-links">
            <li><Link to="/sociedad">Sociedad</Link></li>
            <li><Link to="/deporte">Deporte</Link></li>
            <li><Link to="/mundo">Mundo</Link></li>
            <li><Link to="/policiales">Policiales</Link></li>
            <li><Link to="/economia">Economía</Link></li>
            <li><Link to="/turismo">Turismo</Link></li>
            <li><Link to="/tecnologia">Tecnología</Link></li>
          </ul>
          <div className="navbar-right">
            <div className="navbar-search">
              <input className="search-input" type="search" placeholder="Buscar noticias…" />
              <button className="search-btn" type="button">Buscar</button>
            </div>
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Cambiar tema"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar