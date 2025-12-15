import { useState } from "react";
import "./Hero.css";

export default function Hero() {
  const buses = ["/img/bus1.png", "/img/bus2.png"];
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % buses.length);
  const prev = () => setIndex((index - 1 + buses.length) % buses.length);

  return (
    <section className="hero-modern">
      <div className="hero-bg" />

      <div className="hero-content">
        <div className="hero-left">
          <img src="/img/quijarro.png" className="hero-logo" />

          <h4>TRANSPORTE NACIONAL DE BUSES</h4>

          <h1>
            VIAJA SEGURO
            <br />
            POR TODO BOLIVIA
          </h1>

          <p>
            Pasajes, encomiendas y atención de calidad con buses modernos y
            destinos a todo el país.
          </p>

          <div className="hero-actions">
            <button className="btn-primary">Comprar Pasaje</button>
            <button className="btn-outline">Ver Rutas</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="carousel">
            <button className="nav left" onClick={prev}>‹</button>

            <div className="carousel-window">
              <img
                src={buses[index]}
                className="carousel-img"
              />
            </div>

            <button className="nav right" onClick={next}>›</button>
          </div>

          <div className="hero-call">
            <span>Reservas</span>
            <strong>123-345-4585</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
