import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaPhone } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo y descripción */}
        <div className="footer-section">
          <h2 className="footer-logo">Datech</h2>
          <p className="footer-text">
            Tu tienda de confianza para tecnología de vanguardia.
            <br />
            Laptops, periféricos y accesorios de las mejores marcas.
          </p>
          <div className="social-icons">
            <a href="https://www.facebook.com/DatechStoreTrujillo/"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        {/* Tienda */}
        <div className="footer-section">
          <h3>Tienda</h3>
          <ul>
            <li><a href="#">Laptops</a></li>
            <li><a href="#">Teclados</a></li>
            <li><a href="#">Ratones</a></li>
            <li><a href="#">Auriculares</a></li>
            <li><a href="#">Monitores</a></li>
          </ul>
        </div>

        {/* Soporte */}
        <div className="footer-section">
          <h3>Soporte</h3>
          <ul>
            <li><a href="#">Centro de Ayuda</a></li>
            <li><a href="#">Envíos y Devoluciones</a></li>
            <li><a href="#">Garantía</a></li>
            <li><a href="#">Términos y Condiciones</a></li>
            <li><a href="#">Política de Privacidad</a></li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer-section">
          <h3>Contacto</h3>
          <ul className="contact-list">
            <li><FaEnvelope className="icon" /> <a href="#">Email</a></li>
            <li><FaPhone className="icon" /> <a href="#">Teléfono</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 Datech. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
