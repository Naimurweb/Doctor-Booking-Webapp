import React from "react";
import { getDoctors } from "../utils/localStorageHelpers";
import { Container, Row, Col, Alert } from "react-bootstrap";
import DoctorCard from "./DoctorCard";

const DoctorsList = ({
  doctors,
  selectedState,
  selectedDistrict,
  selectedSpecialty,
}) => {
  const sourceDoctors = getDoctors() || doctors;
  const filteredDoctors = sourceDoctors.filter((doctor) => {
    return (
      (!selectedState || doctor.state === selectedState) &&
      (!selectedDistrict || doctor.district === selectedDistrict) &&
      (!selectedSpecialty || doctor.specialty === selectedSpecialty)
    );
  });

  return (
    <Container className="py-5">
      <h2 className="mb-4 fw-bold">Available Doctors</h2>

      {filteredDoctors.length > 0 ? (
        <Row className="g-4">
          {filteredDoctors.map((doctor) => (
            <Col md={6} lg={4} key={doctor.id}>
              <DoctorCard doctor={doctor} />
            </Col>
          ))}
        </Row>
      ) : (
        <Alert variant="info">
          No doctors found matching your criteria. Please adjust your filters.
        </Alert>
      )}
    </Container>
  );
};

export default DoctorsList;
