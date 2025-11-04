import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const testimonials = [
  {
    name: "Amit S.",
    feedback: "Booking a doctor's appointment is now so easy and fast. I found the best doctor in my city instantly!",
    city: "Kolkata"
  },
  {
    name: "Dr. Priya K.",
    feedback: "As a doctor, the platform is simple to use and really helps me connect with patients.",
    city: "Mumbai"
  },
  {
    name: "Sneha R.",
    feedback: "Loved the specialties section. I booked my dermatologist and got treated quickly.",
    city: "Bangalore"
  }
];

const TestimonialsSection = () => (
  <section className="py-5">
    <Container>
      <h2 className="text-center fw-bold mb-4">Testimonials</h2>
      <Row className="g-4 justify-content-center">
        {testimonials.map(({ name, feedback, city }) => (
          <Col md={4} sm={6} xs={12} key={name}>
            <Card className="h-100 shadow border-0">
              <Card.Body>
                <p className="fst-italic">"{feedback}"</p>
                <h6 className="fw-bold mt-2 mb-0">{name} <span className="text-secondary">{city}</span></h6>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default TestimonialsSection;
