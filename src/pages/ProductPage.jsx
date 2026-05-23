import { Heart, Star } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { products } from "../data/products.js";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const [selectedSize, setSelectedSize] = useState(product?.size[0] || "M");
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!product) return <section className="container page"><h1>Product not found</h1></section>;

  return (
    <section className="container page product-page">
      <div className="product-gallery" style={{ background: product.color }}>
        <span>{product.category}</span>
      </div>
      <div className="product-details">
        <p className="section-kicker">{product.tag}</p>
        <h1>{product.title}</h1>
        <div className="rating"><Star size={17} fill="currentColor" /> {product.rating} customer rating</div>
        <p className="description">{product.description}</p>
        <div className="price-line"><strong>${product.price}</strong><span>${product.oldPrice}</span></div>

        <div className="size-box">
          <h3>Size</h3>
          <div className="chips small-chips">
            {product.size.map((item) => (
              <button key={item} className={selectedSize === item ? "active" : ""} onClick={() => setSelectedSize(item)}>{item}</button>
            ))}
          </div>
        </div>

        <div className="product-actions">
          <button className="dark-btn" onClick={() => addToCart(product, selectedSize)}>Add to cart</button>
          <button className="outline-btn" onClick={() => toggleFavorite(product)}>
            <Heart size={18} /> {isFavorite(product.id) ? "Remove favorite" : "Add favorite"}
          </button>
        </div>
        <Link to="/shop">← Back to shop</Link>
      </div>
    </section>
  );
}
