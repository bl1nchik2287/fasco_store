import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function Favorites() {
  const { favorites } = useFavorites();

  if (!favorites.length) {
    return <section className="container page empty"><h1>No favorites yet</h1><Link className="dark-btn" to="/shop">Find products</Link></section>;
  }

  return (
    <section className="container page">
      <div className="page-title"><p>Wishlist</p><h1>Favorites</h1></div>
      <div className="grid products-grid">
        {favorites.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
