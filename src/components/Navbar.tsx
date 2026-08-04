import "./Navbar.css";
import logo from "../assets/Rino logo circular.png";

function Navbar() {
  return (
    <nav>
      <div className="logo">
        <img src={logo} alt="Logo de Rino" />
      </div>

      <div className="menu">
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Personalizados</a>
        <a href="#">Nosotros</a>
      </div>

      <div>
        <img src="imagen" alt="🛒 " />
      </div>
    </nav>
  );
}

export default Navbar;