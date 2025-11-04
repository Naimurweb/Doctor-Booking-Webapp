import React, { useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getAuth, setAuth } from "../utils/localStorageHelpers";

const AdminLoginModal = ({ show, onHide }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Check admin credentials
    if (form.email === "admin123@gmail.com" && form.password === "admin123") {
      const adminUser = {
        email: "admin123@gmail.com",
        password: "admin123",
        name: "Admin",
        role: "admin"
      };
      
      // Set auth state
      setAuth({ isLoggedIn: true, role: "admin", userData: adminUser });
      
      // Close modal and redirect
      onHide();
      navigate("/admin");
      window.location.reload();
    } else {
      setError("Invalid admin credentials. Please check your email and password.");
      setLoading(false);
    }
  };

  const handleClose = () => {
    setForm({ email: "", password: "" });
    setError("");
    setLoading(false);
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Admin Login</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Admin Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              required
              autoFocus
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Admin Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter admin password"
              required
            />
          </Form.Group>
          <div className="d-grid gap-2">
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AdminLoginModal;

