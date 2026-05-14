// LoginSignup.jsx
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function LoginSignup() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-dark">
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "420px",
          borderRadius: "20px",
          background: "#111827",
          color: "white",
        }}
      >
        <h2 className="text-center fw-bold mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
            />
          </div>

          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm password"
              />
            </div>
          )}

          <button className="btn btn-primary w-100 py-2 fw-bold">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <div className="text-center mt-4">
          <span className="text-light">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
          </span>

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="btn btn-link text-info text-decoration-none"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginSignup;