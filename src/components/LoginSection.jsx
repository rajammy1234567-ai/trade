// LoginSignup.jsx
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

function LoginSignup() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isLogin = location.pathname === "/login";
  const refFromUrl = searchParams.get("ref") || "";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    referralCode: refFromUrl,
  });
  const { login, signup, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin && refFromUrl) {
      setFormData((prev) => ({ ...prev, referralCode: refFromUrl }));
    }
  }, [isLogin, refFromUrl]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLogin) {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        toast.success("Logged in successfully!");
        navigate("/dashboard");
      } else {
        toast.error(result.message);
      }
    } else {
      if (formData.password !== formData.confirmPassword) {
        return toast.error("Passwords do not match");
      }
      const result = await signup({ 
        name: formData.name, 
        email: formData.email, 
        password: formData.password,
        referralCode: formData.referralCode 
      });
      if (result.success) {
        toast.success("Account created successfully!");
        navigate("/dashboard");
      } else {
        toast.error(result.message);
      }
    }
  };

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

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="form-control"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              required
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              required
              className="form-control"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {!isLogin && (
            <>
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  className="form-control"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Referral Code / User ID (Optional)</label>
                <input
                  type="text"
                  name="referralCode"
                  className="form-control"
                  placeholder="Enter referral code or sponsor User ID"
                  value={formData.referralCode}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <button className="btn btn-primary w-100 py-2 fw-bold" disabled={loading}>
            {loading ? "Processing..." : (isLogin ? "Login" : "Create Account")}
          </button>
        </form>

        <div className="text-center mt-4">
          <span className="text-light">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
          </span>

          <button
            onClick={() => navigate(isLogin ? "/signup" : "/login")}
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