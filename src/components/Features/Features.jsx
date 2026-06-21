import "./Features.css";
import {
    FaUsers,
    FaLightbulb,
    FaTrophy,
    FaHeadset
  } from "react-icons/fa";

function Features() {
  return (
    <section
  className="features"
  data-aos="fade-up"
>
      <div className="features-header">
        <span>WHY CHOOSE US</span>
        <h2>Driving Results Through Expertise</h2>
        <p>
          We combine technology, strategy, and innovation to help businesses
          achieve measurable success.
        </p>
      </div>

      <div className="feature-grid">
      <div className="feature-card" data-aos="zoom-in">
        <FaUsers className="feature-icon" />
          <h3>Expert Team</h3>
          <p>Experienced professionals delivering world-class solutions.</p>
        </div>

        <div className="feature-card" data-aos="zoom-in">
          <h3>Innovative Solutions</h3>
          <FaLightbulb className="feature-icon" />
          <p>Modern technologies tailored to your business needs.</p>
        </div>

        <div className="feature-card" data-aos="zoom-in">
        <FaTrophy className="feature-icon" />
          <h3>Proven Results</h3>
          <p>Successful projects with measurable business impact.</p>
        </div>

        <div className="feature-card" data-aos="zoom-in">
        <FaHeadset className="feature-icon" />
          <h3>24/7 Support</h3>
          <p>Dedicated support whenever you need assistance.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;