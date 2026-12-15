import React from "react";
import "../styles/Signup.css";
import { Link } from "react-router";
import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [succsssMsg, setSuccessMsg] = useState("");
  const { signup } = useAuth();
  const handleRegister = async (e) => {
    e.preventDefault();
    console.log("username=", userName);
    console.log("fullname=", fullName);
    console.log("password=", password);
    if (!userName || !fullName || !password) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("password must be greater than equal to 0");
      return;
    }

    try {
      const result = await signup(fullName, userName, password);
    } catch (err) {
      console.log(err.message);
      setErrorMsg(err.message);
    }
  };
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">Apna Video Call</div>
        {errorMsg && <p className="err-msg">{errorMsg}</p>}
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">
          Sign up to connect with your loved ones.
        </p>

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="auth-field">
            <label htmlFor="signup-fullname">Full Name</label>
            <input
              id="signup-fullname"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              onChange={(e) => {
                setFullName(e.target.value);
                setErrorMsg("");
              }}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-username">Username</label>
            <input
              id="signup-username"
              name="username"
              type="text"
              placeholder="Choose a username"
              autoComplete="username"
              onChange={(e) => {
                setUserName(e.target.value);
                setErrorMsg("");
              }}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              onChange={(e) => {
                setPassword(e.target.value);
                setErrorMsg("");
              }}
            />
          </div>

          <button className="auth-submit" type="submit">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}
