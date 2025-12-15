import './BentoGrid.css'
export default function BentoGrid() {
  return (
    <section className="bento">
      <div className="bento-title">
        <h2>EXPLORA NUESTROS SERVICIOS</h2>
        <p>Servicios, rutas y beneficios destacados</p>
      </div>

      <div className="bento-grid">
        <div className="tile tile-1">
          <img src="/img/lp.png" />
          <div className="tile-text">
            <h3>Rutas Nacionales</h3>
            <p>Conexiones a todo el país</p>
          </div>
        </div>

        <div className="tile tile-2">
          <img src="/img/sc.png" />
          <div className="tile-text">
            <h3>Reserva Fácil</h3>
            <p>Compra en línea</p>
          </div>
        </div>

        <div className="tile tile-3">
          <img src="/img/ch.png" />
          <div className="tile-text">
            <h3>Encomiendas</h3>
            <p>Envíos seguros</p>
          </div>
        </div>

        <div className="tile tile-4">
          <img src="/img/sucre.png" />
          <div className="tile-text">
            <h3>Buses Ejecutivos</h3>
            <p>Comodidad total</p>
          </div>
        </div>

        <div className="tile tile-5">
          <img src="/img/bus1.png" />
          <div className="tile-text">
            <h3>Oficinas</h3>
            <p>En todo Bolivia</p>
          </div>
        </div>

        <div className="tile tile-6">
          <img src="/img/bus2.png" />
          <div className="tile-text">
            <h3>Atención 24/7</h3>
            <p>Soporte continuo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
