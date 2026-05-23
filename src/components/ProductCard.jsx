import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image" style={{ background: product.color }}>
        <span>{product.category}</span>
      </Link>
      <div className="product-info">
        <div>
          <h3>{product.title}</h3>
          <p>{product.tag}</p>
        </div>
        <button className={`heart ${isFavorite(product.id) ? "active" : ""}`} onClick={() => toggleFavorite(product)}>
          <Heart size={18} />
        </button>
      </div>
      <div className="rating"><Star size={16} fill="currentColor" /> {product.rating}</div>
      <div className="product-bottom">
        <strong>${product.price}</strong>
        <button className="round-btn" onClick={() => addToCart(product)}><ShoppingBag size={18} /></button>
      </div>
    </article>
  );
}
