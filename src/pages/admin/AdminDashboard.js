import React, { useMemo } from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { getAppointments, setAppointments, getDoctors } from "../../utils/localStorageHelpers";
import { doctorsData } from "../../data/mockData";
import AdminSidebar from "../../components/AdminSidebar";

const AdminDashboard = () => {
  const appointments = useMemo(() => getAppointments(), []);
  const storedDoctors = getDoctors();
  const doctors = storedDoctors || doctorsData;

  const stats = useMemo(() => {
    const uniquePatients = new Set(appointments.map((a) => a.patientEmail || a.email));
    return {
      totalDoctors: doctors.length,
      totalAppointments: appointments.length,
      totalPatients: uniquePatients.size,
    };
  }, [doctors, appointments]);

  const handleCancel = (appointmentId) => {
    const next = appointments.map((a) =>
      a.appointmentId === appointmentId ? { ...a, status: "cancelled" } : a
    );
    setAppointments(next);
    window.location.reload();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  return (
    <Container fluid className="p-0">
      <AdminSidebar>
        <h2 className="fw-bold mb-4">Dashboard</h2>

        {/* Summary Cards */}
        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="text-muted small mb-1">Doctors</div>
                  <div className="h4 m-0 fw-bold">{stats.totalDoctors}</div>
                </div>
                <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                  <span className="fs-4">👨‍⚕️</span>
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
                  <div className="h4 m-0 fw-bold">{stats.totalPatients}</div>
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
            <div className="d-flex align-items-center gap-2 mb-4">
              <span className="fs-4">📅</span>
              <h5 className="mb-0 fw-bold">Latest Bookings</h5>
            </div>
            {appointments.length === 0 ? (
              <div className="text-muted text-center py-4">No bookings yet.</div>
            ) : (
              <div>
                {appointments.slice(0, 10).map((a) => (
                  <div
                    key={a.appointmentId}
                    className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                        <span>👤</span>
                      </div>
                      <div>
                        <div className="fw-semibold">{a.doctorName || "Unknown Doctor"}</div>
                        <div className="text-muted small">Booking on {formatDate(a.date) || a.date}</div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      {a.status === "pending" && (
                        <Button
                          size="sm"
                          variant="danger"
                          className="rounded-circle"
                          style={{ width: '30px', height: '30px', padding: 0, fontSize: '14px' }}
                          onClick={() => handleCancel(a.appointmentId)}
                        >
                          ×
                        </Button>
                      )}
                      {a.status === "accepted" && (
                        <Badge bg="success" className="px-3 py-2">Completed</Badge>
                      )}
                      {a.status === "cancelled" && (
                        <Badge bg="danger" className="px-3 py-2">Cancelled</Badge>
                      )}
                      {a.status === "rejected" && (
                        <Badge bg="danger" className="px-3 py-2">Rejected</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>
      </AdminSidebar>
    </Container>
  );
};

export default AdminDashboard;
