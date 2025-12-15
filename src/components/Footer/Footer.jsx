import './Footer.css'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <img src="/img/quijarro.png" className="footer-logo" />
          <p>Servicio de transporte nacional</p>
        </div>

        <div>
          <h4>Servicios</h4>
          <p>Viajes Nacionales</p>
          <p>Encomiendas</p>
          <p>Buses Ejecutivos</p>
          <p>Reservas Online</p>
        </div>

        <div>
          <h4>Links</h4>
          <p>Inicio</p>
          <p>Servicios</p>
          <p>Precios</p>
          <p>Contacto</p>
        </div>

        <div>
          <h4>Contacto</h4>
          <p>456-575-4551</p>
          <p>info@quijarro.com</p>
          <p>Potosí - Bolivia</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Trans Quijarro Bolivia</p>
      </div>
    </footer>
  );
}
