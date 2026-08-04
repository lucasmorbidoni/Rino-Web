import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <span className="hero__eyebrow">Productos personalizados</span>

        <h1 className="hero__title">
          Pequeños detalles,
          <span> grandes momentos.</span>
        </h1>

        <p className="hero__description">
          Stickers, etiquetas y productos personalizados para cumpleaños,
          eventos, emprendimientos y regalos.
        </p>

        <div className="hero__actions">
          <button className="hero__button hero__button--primary">
            Ver productos
          </button>

          <button className="hero__button hero__button--secondary">
            Crear personalizado
          </button>
        </div>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <div className="hero__circle">🦏</div>
      </div>
    </section>
  );
}

export default Hero;
