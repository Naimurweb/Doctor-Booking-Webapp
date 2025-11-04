import React, { useMemo } from "react";
import { Container, Row, Card, Button, Badge } from "react-bootstrap";
import { getAppointments, setAppointments, getAuth } from "../../utils/localStorageHelpers";
import DoctorSidebar from "../../components/DoctorSidebar";

const DoctorAppointments = () => {
  const auth = getAuth();
  const all = getAppointments();
  const mine = useMemo(() => {
    if (auth?.role !== "doctor") return [];
    return all.filter(
      (a) => a.doctorName === auth?.userData?.name || a.doctorEmail === auth?.userData?.email
    );
  }, [auth, all]);

  const updateStatus = (appointmentId, status) => {
    const next = all.map((a) => (a.appointmentId === appointmentId ? { ...a, status } : a));
    setAppointments(next);
    window.location.reload();
  };

  return (
    <Container fluid className="py-0">
      <Row className="g-0">
        <DoctorSidebar>
          <h2 className="fw-bold mb-4">My Appointments</h2>
      <Card>
        <Card.Body>
          {mine.length === 0 && <div className="text-muted text-center py-4">No appointments yet.</div>}
          {mine.map((a) => (
            <div key={a.appointmentId} className="d-flex justify-content-between align-items-center border rounded p-3 mb-3">
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    {a.patientName?.charAt(0)?.toUpperCase() || 'P'}
                  </div>
                </div>
                <div>
                  <div className="fw-semibold">{a.patientName}</div>
                  <div className="text-muted small">Booking on {a.date}</div>
                  <div className="text-muted small">{a.time}</div>
                </div>
              </div>
              <div className="d-flex align-items-center gap-2">
                {a.status === "pending" && (
                  <>
                    <Button
                      size="sm"
                      variant="success"
                      className="rounded-circle"
                      style={{ width: '35px', height: '35px' }}
                      onClick={() => updateStatus(a.appointmentId, "accepted")}
                    >
                      ✓
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      className="rounded-circle"
                      style={{ width: '35px', height: '35px' }}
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
        </Card.Body>
      </Card>
        </DoctorSidebar>
      </Row>
    </Container>
  );
};

export default DoctorAppointments;

