import "./About.css";
import { FaShieldAlt, FaBolt, FaGlobe, FaStar } from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-top">

        <div className="about-left">

          <h1>
            Engineering <span>Success</span>
            <br />
            Through Intelligence
          </h1>

          <p>
            Clarivise is built on the intersection of deep technical expertise
            and purpose-driven innovation. We don't just build software; we
            architect solutions that provide absolute clarity.
          </p>

          <p>
            From AI-driven automation for SMEs to pro-bono support for
            non-profits, our mission is to ensure that technology serves as a
            bridge to a more efficient and wise future.
          </p>

          <div className="stats-row">
            <div>
              <h2>50+</h2>
              <span>GLOBAL PROJECTS</span>
            </div>

            <div>
              <h2>99%</h2>
              <span>CLIENT CLARITY</span>
            </div>

            <div>
              <h2>24/7</h2>
              <span>AI MONITORING</span>
            </div>
          </div>

        </div>

        <div className="about-right">

          <div className="vision-card">

            <div className="vision-icon">
              <FaStar />
            </div>

            <h2>
              See Clearly.
              <br />
              <span>Act Wisely.</span>
            </h2>

          </div>

        </div>

      </div>

      <div className="feature-row">

        <div className="feature-card">
          <FaShieldAlt />
          <h3>Secure by Design</h3>
          <p>
            Enterprise-grade security embedded into every AI model and
            automation flow.
          </p>
        </div>

        <div className="feature-card">
          <FaBolt />
          <h3>Rapid Deployment</h3>
          <p>
            Move from concept to production in weeks, not months.
          </p>
        </div>

        <div className="feature-card">
          <FaGlobe />
          <h3>Global Impact</h3>
          <p>
            Solutions designed to scale across borders and cultures.
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;