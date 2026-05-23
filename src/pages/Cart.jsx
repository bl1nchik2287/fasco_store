import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { cart, total, changeQuantity, removeFromCart } = useCart();

  if (!cart.length) {
    return <section className="container page empty"><h1>Your cart is empty</h1><Link className="dark-btn" to="/shop">Go shopping</Link></section>;
  }

  return (
    <section className="container page">
      <div className="page-title"><p>Shopping Bag</p><h1>Cart</h1></div>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <article className="cart-item" key={`${item.id}-${item.selectedSize}`}>
              <div className="cart-thumb" style={{ background: item.color }}></div>
              <div>
                <h3>{item.title}</h3>
                <p>Size: {item.selectedSize}</p>
                <strong>${item.price}</strong>
              </div>
              <div className="quantity">
                <button onClick={() => changeQuantity(item.id, item.selectedSize, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => changeQuantity(item.id, item.selectedSize, 1)}>+</button>
              </div>
              <button className="text-btn danger" onClick={() => removeFromCart(item.id, item.selectedSize)}>Remove</button>
            </article>
          ))}
        </div>
        <aside className="summary">
          <h2>Order Summary</h2>
          <p>Subtotal <strong>${total.toFixed(2)}</strong></p>
          <p>Shipping <strong>Free</strong></p>
          <hr />
          <p>Total <strong>${total.toFixed(2)}</strong></p>
          <Link className="dark-btn full" to="/checkout">Checkout</Link>
        </aside>
      </div>
    </section>
  );
}
