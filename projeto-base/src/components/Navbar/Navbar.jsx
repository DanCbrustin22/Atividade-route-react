import styles from "./Navbar.module.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>F1<span>.</span></div>

      <ul className={styles.menu}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/pilotos">Drivers</Link></li>
        <li><Link to="/equipes">Teams</Link></li>
        <li><Link to="/sobre">About</Link></li>
        <li><Link to="/contato">Contact</Link></li>
        <li><Link to="/servicos">Services</Link></li>
      </ul>

    </nav>
  );
}
