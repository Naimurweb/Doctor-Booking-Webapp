import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <h5>About FASTDOC</h5>
            <p className="small">
              Your trusted platform for booking doctor appointments online in
              India.
            </p>
          </Col>
          <Col md={4} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled small">
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Doctors
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </Col>
          <Col md={4} className="mb-4">
            <h5>Contact</h5>
            <p className="small">
              Email: support@fastdoc.in
              <br />
              Phone: +91-1234-567-890
            </p>
          </Col>
        </Row>
        <Row>
          <Col className="text-center border-top pt-3">
            <p className="small mb-0">
              &copy; 2025 FASTDOC. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
