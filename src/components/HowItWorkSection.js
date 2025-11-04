import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const steps = [
  {
    icon: "🔎",
    title: "Find a Doctor",
    desc: "Browse specialties and choose the best doctor near you."
  },
  {
    icon: "📅",
    title: "Book Appointment",
    desc: "Select a time, fill your details and confirm booking."
  },
  {
    icon: "✅",
    title: "Attend Consultation",
    desc: "Visit the doctor or join virtual consultation at your slot."
  }
];

const HowItWorksSection = () => (
  <section className="bg-light py-5">
    <Container>
      <h2 className="text-center fw-bold mb-4">How It Works</h2>
      <Row className="g-4 justify-content-center">
        {steps.map((step) => (
          <Col md={4} sm={6} xs={12} key={step.title}>
            <Card className="h-100 text-center shadow-sm border-0">
              <Card.Body>
                <span style={{ fontSize: "2rem" }}>{step.icon}</span>
                <h5 className="mt-3 fw-bold">{step.title}</h5>
                <p className="text-secondary">{step.desc}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default HowItWorksSection;
