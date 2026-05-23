import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Checkout() {
  const { user } = useAuth();
  const { total, clearCart } = useCart();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", address: "", city: "" });
  const navigate = useNavigate();

  function updateField(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    clearCart();
    navigate("/thank-you");
  }

  return (
    <section className="container page checkout">
      <div className="page-title"><p>Payment</p><h1>Checkout</h1></div>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={updateField} placeholder="Full name" required />
        <input name="email" type="email" value={form.email} onChange={updateField} placeholder="Email" required />
        <input name="address" value={form.address} onChange={updateField} placeholder="Address" required />
        <input name="city" value={form.city} onChange={updateField} placeholder="City" required />
        <div className="summary compact"><p>Total <strong>${total.toFixed(2)}</strong></p></div>
        <button className="dark-btn full">Place order</button>
      </form>
    </section>
  );
}
