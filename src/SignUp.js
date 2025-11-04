import React, { useState } from "react";
import { Form, Button, Card, Container, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm)
      return setError("Passwords do not match");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === form.email))
      return setError("User already exists");

    users.push({ email: form.email, password: form.password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created! Please sign in.");
    navigate("/signin");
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
              Create Account
            </h3>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Re-enter password"
                  value={form.confirm}
                  onChange={(e) =>
                    setForm({ ...form, confirm: e.target.value })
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
                Sign Up
              </Button>
            </Form>

            <div className="text-center mt-3">
              <span>Already have an account? </span>
              <Button
                variant="link"
                onClick={() => navigate("/signin")}
                className="p-0 text-primary"
              >
                Sign In
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}



