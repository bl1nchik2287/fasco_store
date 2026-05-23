import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    signup(name, email, password);
    navigate("/profile");
  }

  return (
    <section className="auth-page">
      <div className="auth-art">Fashion Sale</div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <p className="section-kicker">Create Account</p>
        <h1>Sign Up</h1>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required minLength="4" />
        <button className="dark-btn full">Create account</button>
        <p>Уже есть аккаунт? <Link to="/login">Sign in</Link></p>
      </form>
    </section>
  );
}
