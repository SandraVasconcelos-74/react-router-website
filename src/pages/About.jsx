import { Link } from 'react-router-dom'
import './PageNavigation.css'

function About() {
  return (
    <div className="page-container">
      <h1>Sobre nós</h1>
      <p>
        Esta página contém informações sobre nosso site.
        Estamos construindo uma aplicação React profissional usando técnicas modernas de roteamento.
      </p>

      <div className="page-navigation">
        <Link to="/" className="nav-button">← Voltar para Home</Link>
        <Link to="/contact" className="nav-button">Ir para Contato →</Link>
      </div>
    </div>
  )
}

export default About
