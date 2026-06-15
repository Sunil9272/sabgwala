import Footer from "../components/Footer";
import basket from "./assets/basket.png";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Contact() {
  return (
    <section>
      <section className="contact-page">
        <div className="contact-container">
          {/* Left Side */}

          <div className="contact-content">
            <div className="tagline">🌱 Get In Touch</div>

            <h1>
              Contact <span>Us</span>
            </h1>

            <h2>
              We are here to <span>help you!</span>
            </h2>

            <p>
              Have a question, suggestion or business inquiry? We'd love to hear
              from you.
            </p>

            <div className="contact-details">
              <div>
                📞 <strong>Phone</strong>
                <p>+91 9970948447</p>
              </div>

              <div>
                📍 <strong>Location</strong>
                <p>
                  At/p:- Vambori, Tal:- Rahuri, Dist:- Ahilyanagar, Maharashtra,
                  India. Pin Code:- 413704
                </p>
              </div>
            </div>
          </div>

          {/* Right Side */}

          <div className="contact-image">
            <img src={basket} alt="Fresh Vegetables" />
          </div>
        </div>

        {/* Contact Form */}

        <div className="contact-form-box">
          <h2>Send Us A Message</h2>

          <form
            action="https://formsubmit.co/sunilmore9272@gmail.com"
            method="POST"
          >
            {/* Optional hidden fields */}
            <input
              type="hidden"
              name="_subject"
              value="New Message from SabGवाला Website"
            />

            <input type="hidden" name="_captcha" value="false" />

            <input
              type="hidden"
              name="_next"
              value="https://sabgwala.vercel.app/contact"
            />

            <input type="text" name="name" placeholder="Name" required />

            <input type="email" name="email" placeholder="Email" required />

            <textarea name="message" placeholder="Message" required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="contact-bottom-box">
          <div className="bottom-item">
            <h3>Connect With Us</h3>
            <p>Follow us for updates, offers and fresh produce tips.</p>
          </div>

          <div className="bottom-item">
            <div className="social-icons">
              <a
                href="https://facebook.com/yourpage"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com/yourpage"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/919970948447"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div className="bottom-item">
            <h3>🌾 Thank You</h3>
            <p>
              Thank you for supporting local farmers and choosing
              <strong> SabGवाला</strong>.
            </p>
          </div>

          <div className="bottom-item">
            <h3>🌱 Fresh From Farms</h3>
            <p>Delivered to you with care and quality.</p>
          </div>
        </div>
      </section>

      <Footer />
    </section>
  );
}

export default Contact;
