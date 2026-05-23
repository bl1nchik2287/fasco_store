import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import CurrencyWidget from "../components/CurrencyWidget.jsx";
import { products } from "../data/products.js";

export default function Home() {
  const featured = products.slice(0, 4);
  return (
    <>
      <section className="hero container">
        <div className="hero-card side-card">NEW COLLECTION</div>
        <div className="hero-center">
          <p>ULTIMATE</p>
          <h1>SALE</h1>
          <span>New Collection</span>
          <Link to="/shop" className="dark-btn">Shop Now</Link>
        </div>
        <div className="hero-card side-card second">FASHION 2026</div>
      </section>

      <section className="brands container">
        <span>CHANEL</span><span>LOUIS VUITTON</span><span>PRADA</span><span>Calvin Klein</span><span>Denim</span>
      </section>

      <section className="deals container">
        <div>
          <p className="section-kicker">Deals Of The Month</p>
          <h2>Elegant fashion for every day</h2>
          <p>Макет вдохновлён FASCO eCommerce UI Kit: светлая палитра, крупная типографика, карточки товаров и акцент на каталог.</p>
          <Link to="/shop" className="outline-btn">Buy Now</Link>
        </div>
        <CurrencyWidget />
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <p className="section-kicker">New Arrivals</p>
            <h2>Featured products</h2>
          </div>
          <Link to="/shop">View all</Link>
        </div>
        <div className="grid products-grid">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="newsletter container">
        <h2>Subscribe To Our Newsletter</h2>
        <p>Форма пользовательского ввода: можно использовать как часть функционала проекта.</p>
        <form onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); }}>
          <input type="email" required placeholder="Enter your email" />
          <button className="dark-btn">Subscribe</button>
        </form>
      </section>
    </>
  );
}
