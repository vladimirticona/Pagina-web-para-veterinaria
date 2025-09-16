import logo from './logo.svg';
import './App.css';

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./paginas/home";
import Servicios from "./paginas/servicios";
import Contacto from "./paginas/contacto";
import Dashboard from "./paginas/dashbord";

function App() {
  return (
    <Router>
      <header>
        <h1>Veterinaria Patitas Felices 🐾</h1>
        <nav>
          <Link to="/">Inicio</Link> |{" "}
          <Link to="/servicios">Servicios</Link> |{" "}
          <Link to="/contacto">Contacto</Link> |{" "}
          <Link to="/dashboard">Veterinario</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
export default App;
