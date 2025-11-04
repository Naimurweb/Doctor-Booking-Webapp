import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { specialties } from "../data/mockData"; // Reuse specialties list

const specialtyIcons = [
  "🩺", "❤️", "🦷", "🧴", "🦴", "👶", "👂", "🧠"
];

const SpecialtiesSection = () => (
  <section className="py-5">
    <Container>
      <h2 className="text-center fw-bold mb-4">Our Specialties</h2>
      <Row className="g-4 justify-content-center">
        {specialties.map((sp, idx) => (
          <Col md={3} sm={6} xs={12} key={sp} className="mb-2">
            <Card className="text-center h-100 shadow-sm border-0">
              <Card.Body>
                <span style={{ fontSize: "2rem" }}>{specialtyIcons[idx % specialtyIcons.length]}</span>
                <h5 className="mt-3 fw-bold">{sp}</h5>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default SpecialtiesSection;
