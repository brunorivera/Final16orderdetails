import React from 'react';
import '../styles/Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <h3>Suscríbete y recibe un 10% de descuento</h3>
        <p>Entérate de nuestras últimas colecciones y ofertas exclusivas.</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Ingresa tu email" />
          <button type="submit">Suscribirse</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
