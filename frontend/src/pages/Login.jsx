import React from "react";
import "../styles/Login.css";
import { Link } from "react-router";
import { useState } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
export default function Login() {
  const { login } = useAuth();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [messages, setMessages] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!userName || !password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (password.length < 8) {
      setError("password must be greater than equal to 8 character");
      return;
    }

    try {
      const result = await login(userName, password);
      console.log(result);
    } catch (err) {
      console.log(err.message);
      setError(err.message);
    }
  };
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">Apna Video Call</div>
        {error && <p className="err-msg">{error}</p>}
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Login to continue your conversations.</p>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="auth-field">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              name="username"
              type="text"
              placeholder="Enter your username"
              autoComplete="username"
              onChange={(e) => {
                setUserName(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
          </div>

          <button className="auth-submit" type="submit">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </section>
    </main>
  );
}
