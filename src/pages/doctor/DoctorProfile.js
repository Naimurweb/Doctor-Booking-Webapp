import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { getAuth, setAuth, getUsers, setUsers } from "../../utils/localStorageHelpers";
import DoctorSidebar from "../../components/DoctorSidebar";

const DoctorProfile = () => {
  const auth = getAuth();
  const users = getUsers();
  const currentEmail = auth?.userData?.email;

  const [form, setForm] = useState({
    name: auth?.userData?.name || "",
    email: currentEmail || "",
    password: auth?.userData?.password || "",
    phone: auth?.userData?.phone || "",
    specialty: auth?.userData?.specialty || "",
    degree: auth?.userData?.degree || "",
    experience: auth?.userData?.experience || "",
    fees: auth?.userData?.fees || "",
    about: auth?.userData?.about || "",
    avatar: auth?.userData?.avatar || auth?.userData?.image || "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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
    if (form.experience && Number(form.experience) > 8) {
      setError("Experience cannot exceed 8 years.");
      return;
    }
    const updatedUsers = users.map((u) =>
      u.email === currentEmail && u.role === auth?.role
        ? { ...u, ...form }
        : u
    );
    setUsers(updatedUsers);

    const newAuth = {
      ...auth,
      userData: { ...auth.userData, ...form },
    };
    setAuth(newAuth);

    setMessage("Profile updated successfully.");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <Container fluid className="py-0">
      <Row className="g-0">
        <DoctorSidebar>
          <h2 className="fw-bold mb-4">My Profile</h2>
      <Card>
        <Card.Body>
          {message && <Alert variant="success">{message}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSave}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control name="name" value={form.name} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={form.email} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Specialty</Form.Label>
                  <Form.Control name="specialty" value={form.specialty} onChange={handleChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Degree</Form.Label>
                  <Form.Control name="degree" value={form.degree} onChange={handleChange} />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Experience (years) - Max 8 years</Form.Label>
                  <Form.Control 
                    type="number" 
                    name="experience" 
                    value={form.experience} 
                    onChange={handleChange} 
                    min="0" 
                    max="8" 
                  />
                  {form.experience && Number(form.experience) > 8 && (
                    <Form.Text className="text-danger">
                      Experience cannot exceed 8 years.
                    </Form.Text>
                  )}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Consultation Fees</Form.Label>
                  <Form.Control type="number" name="fees" value={form.fees} onChange={handleChange} />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>About</Form.Label>
              <Form.Control as="textarea" rows={3} name="about" value={form.about} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control name="phone" value={form.phone} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Avatar URL</Form.Label>
              <Form.Control name="avatar" value={form.avatar} onChange={handleChange} placeholder="https://..." />
            </Form.Group>
            <div className="d-grid">
              <Button type="submit" variant="primary">Save Changes</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
        </DoctorSidebar>
      </Row>
    </Container>
  );
};

export default DoctorProfile;

