import "./Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      quote:
        "Clarivise transformed our operations with an AI strategy that actually makes sense for our scale.",
      name: "Sarah Montgomery",
      role: "COO, NEXUS GROWTH",
    },
    {
      quote:
        "Their technical depth is matched only by their commitment to ethical AI implementation.",
      name: "David Chen",
      role: "HEAD OF TECH, SOLACE SYSTEMS",
    },
    {
      quote:
        "A truly collaborative partner that prioritizes clarity above all else.",
      name: "Elena Rodriguez",
      role: "FOUNDER, GREENPATH",
    },
  ];

  return (
    <section
      className="testimonials"
      id="testimonials"
      data-aos="fade-up"
    >
      <h2>
        Voices of <span>Partnership</span>
      </h2>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="quote">"{item.quote}"</p>

            <div className="client-info">
              <h4>{item.name}</h4>
              <span>{item.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;