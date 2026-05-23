import { Link } from "react-router-dom";
export default function ThankYou() {
  return (
    <section className="thank-you">
      <h1>Thank You For Shopping With Us</h1>
      <p>Заказ оформлен. Корзина очищена, пользовательский сценарий завершён.</p>
      <Link className="dark-btn" to="/shop">Continue shopping</Link>
    </section>
  );
}
