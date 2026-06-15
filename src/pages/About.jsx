import Footer from "../components/Footer";
import farmer from "./assets/farmer.png";
function About() {
  return (
    <section>
      <section className="about-page">
        <div className="about-container">
          {/* Left Side */}
          <div className="about-content">
            <h1>
              Bridging Farms To Families
              <br />
              With <span>Trust, Quality & Care</span>
            </h1>

            <p>
              At SabGवाला, we believe everyone deserves access to fresh, natural
              and safe produce. We work directly with trusted farmers across
              Maharashtra to bring you the freshest vegetables, sprouts and
              fruits.
            </p>

            <div className="about-stats">
              <div>
                <h2>50+</h2>
                <p>Trusted Farmers</p>
              </div>

              <div>
                <h2>500+</h2>
                <p>Happy Families</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="about-image">
            <img src={farmer} alt="Farmer" />
          </div>
        </div>

        {/* Journey Section */}

        <div className="journey-section">
          <h2>Our Journey</h2>

          <div className="journey-grid">
            <div>
              <span>🌱</span>
              <h3>From Farmers</h3>
              <p>Partnering with trusted farmers across Maharashtra.</p>
            </div>

            <div>
              <span>🥬</span>
              <h3>Carefully Selected</h3>
              <p>Only the best produce reaches our customers.</p>
            </div>

            <div>
              <span>✔️</span>
              <h3>Quality Checked</h3>
              <p>Every product undergoes strict quality checks.</p>
            </div>

            <div>
              <span>🚚</span>
              <h3>Delivered To You</h3>
              <p>Freshness delivered directly to your doorstep.</p>
            </div>
          </div>
        </div>
        {/* Why Choose SabGवाला */}

        <div className="why-choose">
          <h2>
            Why Choose <span>SabGवाला?</span>
          </h2>

          <p className="why-subtitle">
            We are committed to delivering fresh, natural and safe produce with
            trust and care in every step.
          </p>

          <div className="why-grid">
            <div className="why-card">
              <span>🥬</span>
              <h3>Wide Variety</h3>
              <p>Vegetables, sprouts and fruits — all in one place.</p>
            </div>

            <div className="why-card">
              <span>✔️</span>
              <h3>Best Quality</h3>
              <p>
                We ensure only the freshest and best quality produce reaches
                you.
              </p>
            </div>

            <div className="why-card">
              <span>🌱</span>
              <h3>Farm Fresh</h3>
              <p>Sourced directly from trusted farmers across Maharashtra.</p>
            </div>

            <div className="why-card">
              <span>💚</span>
              <h3>Healthy Choice</h3>
              <p>Fresh, natural and nutritious products for your family.</p>
            </div>

            <div className="why-card">
              <span>🚜</span>
              <h3>Support Farmers</h3>
              <p>
                Every order helps farmers earn better value for their produce.
              </p>
            </div>

            <div className="why-card">
              <span>🚚</span>
              <h3>Reliable Service</h3>
              <p>Timely delivery and customer-focused service you can trust.</p>
            </div>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </section>
  );
}

export default About;
