import { Link } from 'react-router-dom'
import './PageNavigation.css'

function Contact() {
  return (
    <div className="page-container">
      <h1>Contato</h1>
      <p>
        Esta é nossa página de contato.
        Sinta-se à vontade para entrar em contato para mais informações.
      </p>

      <div className="page-navigation">
        <Link to="/" className="nav-button">← Voltar para Home</Link>
        <Link to="/about" className="nav-button">Ir para Sobre →</Link>
      </div>
    </div>
  )
}

export default Contact
