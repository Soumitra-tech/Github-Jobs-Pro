import React, { useState } from "react";
import { Form, Button, Card, Container, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser || savedUser.email !== form.email || savedUser.password !== form.password) {
      setError("Invalid credentials");
      return;
    }
    localStorage.setItem("loggedIn", "true");
    navigate("/");
  };

  return (
    <Container
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh" }}
    >
      <div style={{ maxWidth: "400px", width: "100%" }}>
        <Card className="shadow-sm border-0">
          <Card.Body>
            <h3 className="text-center mb-4 text-primary">Welcome Back</h3>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </Form.Group>

              <Button type="submit" className="w-100 btn-primary">
                Sign In
              </Button>
            </Form>
            <div className="text-center mt-3">
              Don’t have an account?{" "}
              <Button
                variant="link"
                onClick={() => navigate("/signup")}
                className="p-0"
              >
                Sign Up
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}
