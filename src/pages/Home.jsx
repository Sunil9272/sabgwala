import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/Footer";
import logo from "./assets/main_logo.png";
import analysis from "./assets/Analysis.jpg";
import harvesting from "./assets/harvesting.jpg";
import loading from "./assets/loading.jpg";
import packing from "./assets/packing3.jpg";

function Home() {
  const navigate = useNavigate();
  const [active, setActive] = useState("Home");

  return (
    <section>
      <section className="hero">
        {/* Left Side */}
        <div className="hero-content">
          <img src={logo} alt="SabGवाला" className="hero-logo" />

          <div className="tagline">
            🌱 From Trusted Farmers Across Maharashtra
          </div>

          <h1>
            Fresh Vegetables
            <br />
            From <span>Trusted Farms</span>
          </h1>

          <p>
            We source fresh vegetables from trusted farmers, carefully select
            the best produce, and ensure customers receive excellent quality and
            great value for money.
          </p>

          <div className="hero-features">
            <div>🌱 Farm Fresh</div>
            <div>✔ Quality Checked</div>
            <div>💰 Best Value</div>
            <div>🚚 Reliable Supply</div>
          </div>

          <button className="cta-btn" onClick={() => navigate("/Products")}>
            <ul
              className={active === "Products" ? "active-menu" : ""}
              onClick={() => setActive("Products")}
            >
              Explore Products &#8594;
            </ul>
          </button>
        </div>

        {/* Right Side */}
        <div className="hero-images">
          <img src={analysis} alt="analysis" className="card card0" />
          <img src={harvesting} alt="harvesting" className="card card1" />
          <img src={loading} alt="loading" className="card card2" />
          <img src={packing} alt="Packing" className="card card3" />
        </div>
      </section>
      <div>
        <Footer></Footer>
      </div>
    </section>
  );
}

export default Home;
