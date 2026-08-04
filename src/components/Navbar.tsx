import "./Navbar.css";
import logo from "../assets/Rino logo circular.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Logo de Rino" />
      </div>

      <div className="menu">
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Personalizados</a>
        <a href="#">Nosotros</a>
      </div>

      <div className="cart">
        🛒
      </div>
    </nav>
  );
}

export default Navbar;