import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const stats = [
  { label: "Doctors Available", value: "500+" },
  { label: "Appointments Booked", value: "20,000+" },
  { label: "Cities Served", value: "150+" },
  { label: "Users Registered", value: "10,000+" },
];

const StatsSection = () => (
  <section className="bg-light py-5">
    <Container>
      <Row className="text-center">
        {stats.map(({ label, value }) => (
          <Col md={3} xs={6} className="mb-4" key={label}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <h2 className="fw-bold text-primary">{value}</h2>
                <p className="mb-0 text-secondary">{label}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default StatsSection;
