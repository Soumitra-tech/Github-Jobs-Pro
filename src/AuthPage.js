import React, { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AuthPage({ onAuth }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (isSignup) {
      if (users.find((u) => u.email === form.email)) {
        alert("User already exists. Please sign in.");
        setIsSignup(false);
      } else {
        users.push(form);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("user", form.email);
        onAuth(form.email);
      }
    } else {
      const found = users.find(
        (u) => u.email === form.email && u.password === form.password
      );
      if (found) {
        localStorage.setItem("user", form.email);
        onAuth(form.email);
      } else {
        alert("Invalid credentials.");
      }
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background:
          "linear-gradient(135deg, #0077b5 0%, #0a66c2 50%, #004182 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Card
          className="p-4 shadow-lg border-0 text-center"
          style={{
            width: "360px",
            borderRadius: "20px",
            backdropFilter: "blur(12px)",
            background: "rgba(255, 255, 255, 0.9)",
          }}
        >
          <motion.h2
            className="fw-bold mb-2"
            style={{ color: "#0A66C2" }}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {isSignup ? "Join GitHub Jobs Pro" : "Welcome Back"}
          </motion.h2>
          <p className="text-muted mb-4">
            {isSignup
              ? "Create an account to find your dream job 🚀"
              : "Sign in to continue your career journey 💼"}
          </p>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3 text-start">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </Form.Group>
            <Form.Group className="mb-4 text-start">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </Form.Group>
            <Button
              type="submit"
              variant="primary"
              className="w-100 fw-semibold"
              style={{ borderRadius: "25px" }}
            >
              {isSignup ? "Sign Up" : "Sign In"}
            </Button>
          </Form>

          <div className="mt-3">
            {isSignup ? (
              <p className="text-muted">
                Already have an account?{" "}
                <Button
                  variant="link"
                  className="p-0 fw-semibold"
                  style={{ color: "#0A66C2" }}
                  onClick={() => setIsSignup(false)}
                >
                  Sign In
                </Button>
              </p>
            ) : (
              <p className="text-muted">
                New here?{" "}
                <Button
                  variant="link"
                  className="p-0 fw-semibold"
                  style={{ color: "#0A66C2" }}
                  onClick={() => setIsSignup(true)}
                >
                  Create Account
                </Button>
              </p>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
