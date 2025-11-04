import React from "react";
import { Navbar, Nav, Container, Button, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function AppNavbar() {
  const navigate = useNavigate();

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm mb-4">
      <Container>
        <Navbar.Brand
          onClick={() => navigate("/")}
          style={{
            cursor: "pointer",
            fontWeight: "600",
            color: "#0A58CA",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Image
            src="/logo.png" // ✅ Make sure logo.png is placed inside the public folder
            alt="JobFinder Logo"
            width="40"
            height="40"
            roundedCircle
          />
          JobFinder
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Button
              variant="outline-primary"
              className="me-2"
              onClick={() => navigate("/signin")}
            >
              Sign In
            </Button>
            <Button variant="primary" onClick={() => navigate("/signup")}>
              Sign Up
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

