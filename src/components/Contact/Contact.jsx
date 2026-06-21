import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-left">
          <h2>
            Start Your <span>Clarity</span>
            <br />
            Journey
          </h2>

          <p>
            Ready to redefine what's possible? Let's
            discuss your vision.
          </p>

          <div className="contact-info">
            <div className="contact-item">
              <FaEnvelope />
              <span>clarivise06@gmail.com</span>
            </div>

            <div className="contact-item">
              <FaPhone />
              <span>+91 9960839401</span>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt />
              <span>Indore (MP), India</span>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="form-group">
            <label>FULL NAME</label>
            <input type="text" placeholder="John Doe" />
          </div>

          <div className="form-group">
            <label>EMAIL ADDRESS</label>
            <input type="email" placeholder="john@clarivise.com" />
          </div>

          <div className="form-group full-width">
            <label>MESSAGE</label>
            <textarea
              rows="6"
              placeholder="Tell us about your project or inquiry..."
            ></textarea>
          </div>

          <button className="send-btn">
            Send Inquiry →
          </button>
        </div>

      </div>
    </section>
  );
}

export default Contact;