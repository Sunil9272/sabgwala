import Footer from "../components/Footer";
import leafy from "./assets/leaf.png";
import vegetables from "./assets/daily.png";
import sprouts from "./assets/sprouts.png";
import seasonal from "./assets/seasonal.png";
import fruits from "./assets/fruits.png";
import banner from "./assets/banner.png";

function Products() {
  return (
    <section>
      <section className="products-page">
        <div className="products-banner">
          <div className="products-banner-content">
            <h1>
              Our <span>Products</span>
            </h1>

            <h2>
              Fresh, <span>Natural</span>, Delivered to You.
            </h2>

            <p>
              We deliver a wide range of farm-fresh vegetables across these
              categories.
            </p>
          </div>

          <img
            src={banner}
            alt="Fresh Products"
            className="products-banner-img"
          />
        </div>
        <div className="products-header">
          <h1>
            Our <span>Products</span>
          </h1>

          <p>
            We deliver fresh farm products across Maharashtra, carefully
            selected from trusted farmers and suppliers.
          </p>
        </div>

        <div className="products-grid">
          <div className="product-card">
            <img src={leafy} alt="Leafy Vegetables" />
            <h3>🥬 Leafy Vegetables</h3>
            <p>Fresh spinach, methi, coriander and other leafy greens.</p>
          </div>

          <div className="product-card">
            <img src={vegetables} alt="Daily Vegetables" />
            <h3>🥕 Daily Vegetables</h3>
            <p>Tomato, onion, potato and daily kitchen essentials.</p>
          </div>

          <div className="product-card">
            <img src={sprouts} alt="Sprouts" />
            <h3>🌱 Sprouts</h3>
            <p>
              Wide variety of healthy sprouts for your daily nutrition needs.
            </p>
          </div>

          <div className="product-card">
            <img src={seasonal} alt="Seasonal Vegetables" />
            <h3>🍋 Seasonal Vegetables</h3>
            <p>Fresh seasonal harvests directly from farms.</p>
          </div>

          <div className="product-card">
            <img src={fruits} alt="Fresh Fruits" />
            <h3>🍎 Fruits</h3>
            <p>Fresh fruits sourced from trusted orchards and farms.</p>
          </div>
        </div>

        <div className="products-bottom">
          <h2>🚜 Supporting Farmers, Delivering Freshness</h2>

          <p>
            Every purchase helps farmers receive better value while customers
            enjoy fresh, quality produce at fair prices.
          </p>
        </div>
      </section>
      <Footer></Footer>
    </section>
  );
}

export default Products;
