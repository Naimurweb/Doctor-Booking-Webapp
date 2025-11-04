import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Col } from "react-bootstrap";

const DoctorSidebar = ({ children }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Sidebar Navigation */}
      <Col md={3} lg={2} className="bg-light vh-100 p-3" style={{ minHeight: '100vh' }}>
        <h5 className="mb-4 fw-bold text-primary">FASTDOC</h5>
        <nav className="d-flex flex-column gap-2">
          <Link
            to="/doctor"
            className={`text-decoration-none p-2 rounded d-flex align-items-center gap-2 ${
              isActive("/doctor") ? "bg-primary text-white" : "text-dark"
            }`}
          >
            <span>🏠</span>
            <span>Dashboard</span>
          </Link>
          <Link
            to="/doctor/appointments"
            className={`text-decoration-none p-2 rounded d-flex align-items-center gap-2 ${
              isActive("/doctor/appointments") ? "bg-primary text-white" : "text-dark"
            }`}
          >
            <span>📅</span>
            <span>Appointments</span>
          </Link>
          <Link
            to="/doctor/profile"
            className={`text-decoration-none p-2 rounded d-flex align-items-center gap-2 ${
              isActive("/doctor/profile") ? "bg-primary text-white" : "text-dark"
            }`}
          >
            <span>👤</span>
            <span>Profile</span>
          </Link>
        </nav>
      </Col>
      {/* Main Content */}
      <Col md={9} lg={10} className="p-4">
        {children}
      </Col>
    </>
  );
};

export default DoctorSidebar;

