import React, { useState } from "react";
import { Form, Button, Card, Container, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!found) return setError("Invalid email or password");
    localStorage.setItem("user", form.email);
    navigate("/");
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #007bff 0%, #e9f2ff 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container style={{ maxWidth: "400px" }}>
        <Card
          className="shadow-lg border-0"
          style={{ borderRadius: "16px", background: "white" }}
        >
          <Card.Body>
            <h3 className="text-center mb-4" style={{ color: "#007bff" }}>
              Sign In
            </h3>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                />
              </Form.Group>

              <Button
                variant="primary"
                type="submit"
                className="w-100"
                style={{ borderRadius: "8px" }}
              >
                Sign In
              </Button>
            </Form>

            <div className="text-center mt-3">
              <span>New user? </span>
              <Button
                variant="link"
                onClick={() => navigate("/signup")}
                className="p-0 text-primary"
              >
                Sign Up
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}





