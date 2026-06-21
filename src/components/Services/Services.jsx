import "./Services.css";
import {
  FaHeart,
  FaRobot,
  FaChartLine,
  FaGraduationCap,
  FaHandsHelping,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaHeart />,
      title: "Spiritual Wellbeing",
      description:
        "Tech-enabled mindfulness platforms bringing ancient wisdom into the digital age with Gyani Buddy.",
      featured: true,
    },
    {
      icon: <FaRobot />,
      title: "AI & Automation",
      description:
        "Tailored AI strategies that optimize workflows and drive scalable growth for SMEs.",
    },
    {
      icon: <FaChartLine />,
      title: "Trading & Investment",
      description:
        "Machine learning-powered insights providing clarity in complex financial markets.",
    },
    {
      icon: <FaGraduationCap />,
      title: "Education & Mentorship",
      description:
        "Building the next generation of tech leaders through AI literacy and expert guidance.",
    },
    {
      icon: <FaHandsHelping />,
      title: "Social Impact",
      description:
        "Empowering non-profits with technology for greater community impact.",
    },
  ];

  return (
    <section className="services" id="services" data-aos="fade-up">
      <h2>
        Our Service <span>Ecosystem</span>
      </h2>

      <p className="services-subtitle">
        We provide end-to-end technology solutions across five strategic pillars.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>

            {service.featured && (
              <span className="featured-badge">FEATURED</span>
            )}

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            {service.featured && (
              <a href="#" className="learn-more">
                Learn More →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;