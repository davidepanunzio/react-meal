import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay">
        <h2>Cibo delizioso, consegnato a casa tua</h2>
        <p>
          Scegli il tuo pasto preferito tra la nostra ampia selezione e goditi un pranzo o una cena deliziosa comodamente a casa.
        </p>
        <p>
          Tutti i nostri piatti sono preparati con ingredienti di alta qualità, al momento e ovviamente da chef esperti!
        </p>
      </div>
    </section>
  );
};

export default HeroSection;