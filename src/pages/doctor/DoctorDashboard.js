import React, { useMemo } from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { getAppointments, setAppointments, getAuth } from "../../utils/localStorageHelpers";
import DoctorSidebar from "../../components/DoctorSidebar";

const DoctorDashboard = () => {
  const auth = getAuth();
  const all = getAppointments();
  const mine = useMemo(() => {
    if (auth?.role !== "doctor") return [];
    return all.filter(
      (a) => a.doctorName === auth?.userData?.name || a.doctorEmail === auth?.userData?.email
    );
  }, [auth, all]);

  const stats = useMemo(() => {
    const accepted = mine.filter((a) => a.status === "accepted");
    const totalEarnings = accepted.reduce((sum, a) => sum + (Number(a.fees) || 0), 0);
    const numPatients = new Set(accepted.map((a) => a.patientEmail || a.email)).size;
    return { totalEarnings, numPatients, totalAppointments: mine.length };
  }, [mine]);

  const updateStatus = (appointmentId, status) => {
    const next = all.map((a) => (a.appointmentId === appointmentId ? { ...a, status } : a));
    setAppointments(next);
    window.location.reload();
  };

  return (
    <Container fluid className="py-0">
      <Row className="g-0">
        <DoctorSidebar>
          <h2 className="fw-bold mb-4">Dashboard</h2>

          {/* Summary Cards */}
          <Row className="g-4 mb-4">
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="d-flex align-items-center justify-content-between">
                  <div>
                    <div className="text-muted small mb-1">Earnings</div>
                    <div className="h4 m-0 fw-bold">₹{stats.totalEarnings}</div>
                  </div>
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                    <span className="fs-4">💰</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="d-flex align-items-center justify-content-between">
                  <div>
                    <div className="text-muted small mb-1">Appointments</div>
                    <div className="h4 m-0 fw-bold">{stats.totalAppointments}</div>
                  </div>
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                    <span className="fs-4">📖</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="d-flex align-items-center justify-content-between">
                  <div>
                    <div className="text-muted small mb-1">Patients</div>
                    <div className="h4 m-0 fw-bold">{stats.numPatients}</div>
                  </div>
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                    <span className="fs-4">👥</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Latest Bookings */}
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="mb-4 fw-bold">Latest Bookings</h5>
              {mine.length === 0 ? (
                <div className="text-muted text-center py-4">No bookings yet.</div>
              ) : (
                <div>
                  {mine.slice(0, 10).map((a) => (
                    <div
                      key={a.appointmentId}
                      className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                          {a.patientName?.charAt(0)?.toUpperCase() || 'P'}
                        </div>
                        <div>
                          <div className="fw-semibold">{a.patientName}</div>
                          <div className="text-muted small">Booking on {a.date}</div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        {a.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              variant="success"
                              className="rounded-circle"
                              style={{ width: '35px', height: '35px', padding: 0 }}
                              onClick={() => updateStatus(a.appointmentId, "accepted")}
                            >
                              ✓
                            </Button>
                            <Button
                              size="sm"
                              variant="danger"
                              className="rounded-circle"
                              style={{ width: '35px', height: '35px', padding: 0 }}
                              onClick={() => updateStatus(a.appointmentId, "rejected")}
                            >
                              ×
                            </Button>
                          </>
                        )}
                        {a.status === "accepted" && (
                          <Badge bg="success" className="px-3 py-2">Completed</Badge>
                        )}
                        {a.status === "rejected" && (
                          <Badge bg="danger" className="px-3 py-2">Rejected</Badge>
                        )}
                        {a.status === "cancelled" && (
                          <Badge bg="secondary" className="px-3 py-2">Cancelled</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </DoctorSidebar>
      </Row>
    </Container>
  );
};

export default DoctorDashboard;
