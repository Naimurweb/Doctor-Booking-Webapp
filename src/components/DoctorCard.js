import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();

  return (
    <Card className="doctor-card">
      <Card.Body>
        <div className="text-center mb-3">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="rounded-circle"
            width="80"
            height="80"
          />
        </div>
        <Card.Title className="text-center fw-bold">{doctor.name}</Card.Title>
        <Card.Subtitle className="text-center text-muted mb-3">
          {doctor.specialty}
        </Card.Subtitle>

        <Row className="text-center mb-3 small">
          <Col xs={6}>
            <p className="mb-0">
              <strong>Experience:</strong> {doctor.experience} years
            </p>
          </Col>
          <Col xs={6}>
            <p className="mb-0">
              <strong>Rating:</strong> ⭐ {doctor.rating}
            </p>
          </Col>
        </Row>

        <p className="text-muted small">{doctor.about}</p>

        <div className="d-grid gap-2 mb-2">
          <p className="text-center fw-bold text-success">
            Consultation Fee: ₹{doctor.fees}
          </p>
        </div>

        <div className="d-grid gap-2">
          <Button
            variant="primary"
            onClick={() => navigate(`/doctor/${doctor.id}`)}
          >
            View Profile
          </Button>
          <Button
            variant="success"
            onClick={() => navigate(`/book/${doctor.id}`)}
          >
            Book Appointment
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default DoctorCard;
