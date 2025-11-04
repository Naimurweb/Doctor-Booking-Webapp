import React, { useMemo } from "react";
import { Container, Row, Col, Table, Button, Card, Badge } from "react-bootstrap";
import { getAppointments, setAppointments } from "../../utils/localStorageHelpers";
import AdminSidebar from "../../components/AdminSidebar";

const AdminAppointments = () => {
  const appointments = useMemo(() => getAppointments(), []);

  const handleCancel = (appointmentId) => {
    const next = appointments.map((a) =>
      a.appointmentId === appointmentId ? { ...a, status: "cancelled" } : a
    );
    setAppointments(next);
    window.location.reload();
  };

  return (
    <Container fluid className="p-0">
      <AdminSidebar>
        <h2 className="fw-bold mb-4">Appointments</h2>
        <Card className="border-0 shadow-sm">
          <Card.Body>
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Doctor</th>
                  <th>Date & Time</th>
                  <th>Patient</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">
                      No appointments yet
                    </td>
                  </tr>
                )}
                {appointments.map((a) => (
                  <tr key={a.appointmentId}>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        disabled={a.status === "cancelled"}
                        onClick={() => handleCancel(a.appointmentId)}
                      >
                        Cancel
                      </Button>
                    </td>
                    <td>{a.doctorName || "Unknown"}</td>
                    <td>{a.date} {a.time}</td>
                    <td>{a.patientName || "Unknown"}</td>
                    <td>
                      <Badge
                        bg={
                          a.status === "accepted"
                            ? "success"
                            : a.status === "rejected"
                            ? "danger"
                            : a.status === "cancelled"
                            ? "secondary"
                            : "warning"
                        }
                      >
                        {a.status ? a.status.toUpperCase() : "PENDING"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </AdminSidebar>
    </Container>
  );
};

export default AdminAppointments;

