import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getAuth, setAuth, getUsers, setUsers } from "../utils/localStorageHelpers";

const Profile = () => {
  const navigate = useNavigate();
  const [auth, setAuthState] = useState(getAuth());
  const [users, setUsersState] = useState(getUsers());
  const currentEmail = auth?.userData?.email;

  const [form, setForm] = useState({
    name: auth?.userData?.name || "",
    email: currentEmail || "",
    password: auth?.userData?.password || "",
    phone: auth?.userData?.phone || "",
    avatar: auth?.userData?.avatar || "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth?.isLoggedIn) {
      navigate("/login");
    }
  }, [auth, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email) {
      setError("Name and email are required.");
      return;
    }
    // Update users list
    const updatedUsers = users.map((u) =>
      u.email === currentEmail && u.role === auth?.role
        ? { ...u, ...form }
        : u
    );
    setUsers(updatedUsers);
    setUsersState(updatedUsers);

    // Update auth
    const newAuth = {
      ...auth,
      userData: { ...auth.userData, ...form },
    };
    setAuth(newAuth);
    setAuthState(newAuth);

    setMessage("Profile updated successfully.");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card>
            <Card.Body>
              <h3 className="mb-3">My Profile</h3>
              {message && <Alert variant="success">{message}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={handleSave}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control name="name" value={form.name} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={form.email} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" name="password" value={form.password} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control name="phone" value={form.phone} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Avatar URL</Form.Label>
                  <Form.Control name="avatar" value={form.avatar} onChange={handleChange} placeholder="https://..." />
                </Form.Group>
                <div className="d-grid">
                  <Button type="submit" variant="primary">Save Changes</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;


