import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Login = ({ users, onLogin }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check for admin login
    if (form.email === "admin123@gmail.com" && form.password === "admin123") {
      const adminUser = {
        email: "admin123@gmail.com",
        password: "admin123",
        name: "Admin",
        role: "admin"
      };
      onLogin?.(adminUser);
      setMessage("Login successful! Redirecting...");
      setTimeout(() => navigate("/"), 1000);
      return;
    }
    
    // Check regular users
    const found = users.find(
      (u) => u.email === form.email && u.password === form.password
    );
    if (!found) {
      setMessage("Invalid credentials.");
      return;
    }
    onLogin?.(found);
    setMessage("Login successful! Redirecting...");
    setTimeout(() => navigate("/"), 1000);
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <h3>Login</h3>
          {message && <Alert variant="danger">{message}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
            </Form.Group>
            <Button type="submit" variant="primary" className="w-100">
              Login
            </Button>
          </Form>
          <div className="mt-3">
            No account? <a href="/register">Register</a>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
