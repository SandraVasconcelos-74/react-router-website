import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <h2 className="logo">MyReactSite</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Sobre</Link>
        <Link to="/contact">Contato</Link>
        <Link to="/user/1">User</Link>
      </nav>
    </header>
  )
}

export default Header
