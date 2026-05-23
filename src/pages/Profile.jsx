import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function Profile() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { favorites } = useFavorites();

  if (!user) {
    return <section className="container page empty"><h1>Сначала войдите в аккаунт</h1><Link className="dark-btn" to="/login">Sign in</Link></section>;
  }

  return (
    <section className="container page profile">
      <div className="page-title"><p>Account</p><h1>Profile</h1></div>
      <div className="profile-card">
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <div className="profile-stats">
          <span>Cart items: <strong>{count}</strong></span>
          <span>Favorites: <strong>{favorites.length}</strong></span>
        </div>
        <button className="outline-btn" onClick={logout}>Logout</button>
      </div>
    </section>
  );
}
