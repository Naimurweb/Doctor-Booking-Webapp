import React, { useMemo } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { getDoctors } from "../../utils/localStorageHelpers";
import { doctorsData } from "../../data/mockData";
import AdminSidebar from "../../components/AdminSidebar";

const DoctorsList = () => {
  const storedDoctors = getDoctors();
  const doctors = storedDoctors || doctorsData;

  return (
    <Container fluid className="p-0">
      <AdminSidebar>
        <h2 className="fw-bold mb-4">Doctors List</h2>
        <Row className="g-4">
          {doctors.map((doctor) => (
            <Col md={6} lg={4} key={doctor.id}>
              <Card className="border-0 shadow-sm h-100">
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
                  <h5 className="text-center fw-bold">{doctor.name}</h5>
                  <p className="text-center text-muted mb-2">{doctor.specialty}</p>
                  <div className="text-center">
                    <p className="mb-1">
                      <strong>Experience:</strong> {doctor.experience} years
                    </p>
                    <p className="mb-1">
                      <strong>Fees:</strong> ₹{doctor.fees}
                    </p>
                    {doctor.degree && (
                      <p className="mb-0 small text-muted">{doctor.degree}</p>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </AdminSidebar>
    </Container>
  );
};

export default DoctorsList;

