import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
// import HeroImg from "../HeroImg.jpg";

const HeroSection = ({
  states = [],
  districts = [],
  specialties = [],
  selectedState = "",
  selectedDistrict = "",
  selectedSpecialty = "",
  onChangeState,
  onChangeDistrict,
  onChangeSpecialty,
  onSearch,
}) => {
  const navigate = useNavigate();

  const handleSearch = () => {
    if (selectedState || selectedDistrict || selectedSpecialty) {
      onSearch?.();
      navigate("/doctors");
    }
  };

  return (
    <div className="hero-section">
      <Container>
        <h2 className="fw-bold mb-2 text-white">FASTDOC - BOOK A DOCTOR!</h2>
        <p className="text-light mb-5">
          India&apos;s best online appointment scheduling platform
        </p>

        <Row className="justify-content-center mb-5">
          <Col xs={12} md={10} lg={12}>
            <Row className="g-2">
              <Col md={3} sm={6} xs={12}>
                <Form.Select
                  size="lg"
                  value={selectedState}
                  onChange={(e) => onChangeState?.(e.target.value)}
                  className="shadow-sm"
                >
                  <option value="">State</option>
                  {states.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col md={3} sm={6} xs={12}>
                <Form.Select
                  size="lg"
                  value={selectedDistrict}
                  onChange={(e) => onChangeDistrict?.(e.target.value)}
                  disabled={!selectedState}
                  className="shadow-sm"
                >
                  <option value="">District</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col md={4} sm={6} xs={12}>
                <Form.Select
                  size="lg"
                  value={selectedSpecialty}
                  onChange={(e) => onChangeSpecialty?.(e.target.value)}
                  className="shadow-sm"
                >
                  <option value="">Specialization</option>
                  {specialties.map((sp) => (
                    <option key={sp} value={sp}>
                      {sp}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col md={2} sm={6} xs={12}>
                <Button
                  className="btn-search w-100 text-white fw-semibold"
                  size="lg"
                  onClick={handleSearch}
                >
                  Search
                </Button>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeroSection;
