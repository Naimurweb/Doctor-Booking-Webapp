import React from "react";
import { Container, Row, Col, Button, Badge, Alert } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { doctorsData } from "../data/mockData";
import { getDoctors } from "../utils/localStorageHelpers";

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const list = getDoctors() || doctorsData;
  const doctor = list.find((d) => d.id === parseInt(id));

  if (!doctor) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Doctor not found!</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col md={4} className="text-center mb-4">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="rounded-circle"
            width="200"
            height="200"
          />
        </Col>
        <Col md={8}>
          <h2 className="fw-bold mb-2">{doctor.name}</h2>
          <Badge bg="info" className="mb-3">
            {doctor.specialty}
          </Badge>

          <div className="mb-4">
            <p>
              <strong>Experience:</strong> {doctor.experience} years
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {doctor.rating}
            </p>
            <p>
              <strong>Consultation Fee:</strong> ₹{doctor.fees}
            </p>
            <p>
              <strong>Qualifications:</strong> {doctor.about}
            </p>
          </div>

          <div className="mb-4">
            <h5>Availability:</h5>
            <div>
              {doctor.availability.map((day) => (
                <Badge key={day} bg="success" className="me-2">
                  {day}
                </Badge>
              ))}
            </div>
          </div>

          <Button
            variant="success"
            size="lg"
            onClick={() => navigate(`/book/${doctor.id}`)}
          >
            Book Appointment Now
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="ms-2"
            onClick={() => navigate("/doctors")}
          >
            Back to Doctors
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default DoctorDetails;
