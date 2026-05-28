import { Link } from "react-router-dom"
import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/estadios">Estádios</Link>
        <Link to="/jogadores">Jogadores</Link>
        <Link to="/jogos">Jogos</Link>
        <Link to="/selecoes">Seleções</Link>
    </nav>
  )
}

export default Navbar
