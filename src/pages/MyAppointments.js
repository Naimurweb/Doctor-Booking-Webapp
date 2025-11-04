import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
  Badge,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const MyAppointments = ({ appointments, onCancel }) => {
  const navigate = useNavigate();

  return (
    <Container className="py-5">
      <h2 className="mb-4 fw-bold">My Appointments</h2>

      {appointments.length > 0 ? (
        <Row className="g-4">
          {appointments.map((appointment, index) => (
            <Col md={6} lg={4} key={index}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <div className="mb-3 d-flex justify-content-between align-items-center">
                    <Badge bg="primary">{appointment.appointmentId}</Badge>
                    <Badge bg={appointment.status === "accepted" ? "success" : appointment.status === "rejected" ? "danger" : appointment.status === "cancelled" ? "secondary" : "warning"}>
                      {appointment.status ? appointment.status.toUpperCase() : "PENDING"}
                    </Badge>
                  </div>

                  <h5 className="card-title">{appointment.doctorName}</h5>
                  <p className="text-muted small">{appointment.specialty}</p>

                  <div className="mb-3">
                    <p className="mb-1">
                      <strong>Patient:</strong> {appointment.patientName}
                    </p>
                    <p className="mb-1">
                      <strong>Email:</strong> {appointment.email}
                    </p>
                    <p className="mb-1">
                      <strong>Phone:</strong> {appointment.phone}
                    </p>
                  </div>

                  <div className="mb-3 p-3 bg-light rounded">
                    <p className="mb-1">
                      <strong>Date:</strong> {appointment.date}
                    </p>
                    <p className="mb-0">
                      <strong>Time:</strong> {appointment.time}
                    </p>
                  </div>

                  {appointment.notes && (
                    <p className="small">
                      <strong>Notes:</strong> {appointment.notes}
                    </p>
                  )}

                  <p className="fw-bold text-success mb-3">
                    Fee: ₹{appointment.fees}
                  </p>

                  <div className="d-grid gap-2">
                    <Button variant="warning" size="sm" disabled>
                      Reschedule
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      disabled={appointment.status === "cancelled"}
                      onClick={() => onCancel?.(appointment.appointmentId)}
                    >
                      Cancel
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Alert variant="info">
          No appointments booked yet.{" "}
          <Button
            variant="link"
            onClick={() => navigate("/doctors")}
            className="p-0"
          >
            Book your first appointment
          </Button>
        </Alert>
      )}
    </Container>
  );
};

export default MyAppointments;
