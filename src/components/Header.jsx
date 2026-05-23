import { Heart, ShoppingBag, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function Header() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { favorites } = useFavorites();

  return (
    <header className="header">
      <Link to="/" className="logo">FASCO</Link>
      <nav className="nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/cart">Cart</NavLink>
      </nav>
      <div className="header-actions">
        <Link to="/favorites" className="icon-link"><Heart size={19} /> <span>{favorites.length}</span></Link>
        <Link to="/cart" className="icon-link"><ShoppingBag size={19} /> <span>{count}</span></Link>
        {user ? (
          <>
            <Link to="/profile" className="icon-link"><User size={19} /> {user.name}</Link>
            <button className="text-btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="dark-btn small">Sign in</Link>
        )}
      </div>
    </header>
  );
}
