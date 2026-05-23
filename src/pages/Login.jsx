import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("demo@fasco.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  function handleDemo() {
    signup("Demo User", "demo@fasco.com", "123456");
    navigate("/profile");
  }

  function handleSubmit(e) {
    e.preventDefault();
    try {
      login(email, password);
      navigate("/profile");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-art">FASCO</div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <p className="section-kicker">Welcome Back</p>
        <h1>Sign In</h1>
        {error && <p className="error">{error}</p>}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <button className="dark-btn full">Sign In</button>
        <button type="button" className="outline-btn full" onClick={handleDemo}>Create demo account</button>
        <p>Нет аккаунта? <Link to="/signup">Sign up</Link></p>
      </form>
    </section>
  );
}
