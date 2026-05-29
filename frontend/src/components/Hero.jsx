import "../styles/hero.css";

import heroBg from "../assets/hero-bg.png";

import { useEffect, useState } from "react";

function Hero() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <section className="hero">

      <div
        className="hero-bg"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(0,0,0,0.55),
              rgba(0,0,0,0.8)
            ),
            url(${heroBg})
          `,

          transform: `translateY(${offsetY * 0.35}px) scale(1.1)`,
        }}
      />

      <div className="hero-overlay">
        <h1>
          Encontrá los mejores eventos
        </h1>

        <p>
          Shows, fiestas y experiencias únicas
          en un solo lugar.
        </p>

        <button>
          Ver Eventos
        </button>
      </div>

    </section>
  );
}

export default Hero;