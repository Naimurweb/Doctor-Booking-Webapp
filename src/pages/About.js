import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const About = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={10}>
          <h2 className="fw-bold mb-4 text-center">About FASTDOC</h2>
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <p className="lead">
                FASTDOC is a modern healthcare platform that connects patients with qualified doctors,
                making medical appointments accessible and convenient.
              </p>
              <h5 className="mt-4 mb-3">Our Mission</h5>
              <p>
                To revolutionize healthcare accessibility by providing a seamless platform where patients
                can easily find and book appointments with doctors, while doctors can efficiently manage
                their practice and patient relationships.
              </p>
              <h5 className="mt-4 mb-3">Key Features</h5>
              <ul>
                <li>Easy doctor search by location, specialty, and availability</li>
                <li>Online appointment booking system</li>
                <li>Secure patient profiles and medical history</li>
                <li>Doctor dashboard for appointment management</li>
                <li>Admin panel for system administration</li>
              </ul>
              <h5 className="mt-4 mb-3">Why Choose FASTDOC?</h5>
              <p>
                We understand the importance of timely medical care. Our platform is designed to make
                healthcare booking as simple and fast as possible, ensuring you get the care you need
                when you need it.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default About;

