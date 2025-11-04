import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getDoctors, setDoctors } from "../../utils/localStorageHelpers";
import { specialties, states, districtsData } from "../../data/mockData";
import AdminSidebar from "../../components/AdminSidebar";

const AddDoctor = () => {
  const navigate = useNavigate();
  const existing = getDoctors() || [];
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    specialty: "",
    degree: "",
    experience: "",
    fees: "",
    about: "",
    state: "",
    district: "",
    image: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password || !form.specialty || !form.degree || !form.experience || !form.fees || !form.about) {
      setError("Please fill all required fields.");
      return;
    }
    const experience = Number(form.experience);
    if (experience > 8) {
      setError("Experience cannot exceed 8 years.");
      return;
    }
    const newDoc = {
      ...form,
      id: Date.now(),
      experience: experience,
      fees: Number(form.fees),
      rating: 0,
      availability: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    };
    const next = [...existing, newDoc];
    setDoctors(next);
    setMessage("Doctor added successfully.");
    setTimeout(() => navigate("/admin"), 1200);
  };

  return (
    <Container fluid className="p-0">
      <AdminSidebar>
        <h2 className="fw-bold mb-4">Add Doctor</h2>
        <Card className="border-0 shadow-sm">
          <Card.Body>
            <h4 className="mb-3">Add New Doctor</h4>
              {message && <Alert variant="success">{message}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={onSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Profile Picture</Form.Label>
                      <Form.Control type="file" accept="image/*" onChange={onFileChange} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    {form.image && (
                      <img src={form.image} alt="preview" width="80" height="80" className="rounded-circle mt-4" />
                    )}
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control name="name" value={form.name} onChange={onChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={form.email} onChange={onChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Set Password</Form.Label>
                  <Form.Control type="password" name="password" value={form.password} onChange={onChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Speciality</Form.Label>
                  <Form.Select name="specialty" value={form.specialty} onChange={onChange} required>
                    <option value="">Select speciality</option>
                    {specialties.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Degree</Form.Label>
                  <Form.Control name="degree" value={form.degree} onChange={onChange} required />
                </Form.Group>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Experience (years) - Max 8 years</Form.Label>
                      <Form.Control 
                        type="number" 
                        name="experience" 
                        value={form.experience} 
                        onChange={onChange} 
                        min="0" 
                        max="8" 
                        required 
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
                      <Form.Label>Fees</Form.Label>
                      <Form.Control type="number" name="fees" value={form.fees} onChange={onChange} required />
                    </Form.Group>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>State</Form.Label>
                      <Form.Select name="state" value={form.state} onChange={onChange}>
                        <option value="">Select state</option>
                        {states.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>District</Form.Label>
                      <Form.Select name="district" value={form.district} onChange={onChange}>
                        <option value="">Select district</option>
                        {(districtsData[form.state] || []).map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-4">
                  <Form.Label>About Doctor</Form.Label>
                  <Form.Control as="textarea" rows={3} name="about" value={form.about} onChange={onChange} required />
                </Form.Group>
                <div className="d-grid">
                  <Button type="submit">Save Doctor</Button>
                </div>
              </Form>
          </Card.Body>
        </Card>
      </AdminSidebar>
    </Container>
  );
};

export default AddDoctor;


