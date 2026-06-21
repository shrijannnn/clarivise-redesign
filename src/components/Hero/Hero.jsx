import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

  <h1>
    Clarity Meets
    <span> Pure Wisdom.</span>
  </h1>

  <p>
    Empowering modern businesses with bespoke AI solutions
    designed to transform complexity into actionable,
    high-impact growth.
  </p>

  <div className="hero-buttons">

  <a href="#services" className="primary-btn">
  Explore Our Services →
</a>

<a href="#about" className="secondary-btn">
  Learn More
</a>

  </div>

</section>
  );
}

export default Hero;