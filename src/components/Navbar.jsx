import { Link } from "react-router-dom";
import './styles.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/about" className="nav-link">About</Link>
      <Link to="/contact" className="nav-link">Contact</Link>
      <Link to="/master" className="nav-link">Master</Link>
    </nav>
  );
}

export default Navbar;
