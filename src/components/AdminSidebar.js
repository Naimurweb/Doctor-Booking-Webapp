import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Col } from "react-bootstrap";
import { getAuth, setAuth } from "../utils/localStorageHelpers";

const AdminSidebar = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    setAuth({ isLoggedIn: false });
    navigate("/");
    window.location.reload();
  };

  return (
    <>
      {/* Header */}
      <div className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px' }}>
            P
          </div>
          <span className="fw-bold">Prescripto Dashboard Panel</span>
          <span className="badge bg-secondary rounded-pill ms-2">Admin</span>
        </div>
        <button
          onClick={handleLogout}
          className="btn btn-primary rounded-pill px-3"
          style={{ color: 'white' }}
        >
          Logout
        </button>
      </div>

      <div className="d-flex" style={{ minHeight: 'calc(100vh - 60px)' }}>
        {/* Sidebar Navigation */}
        <Col md={3} lg={2} className="bg-light p-3 border-end" style={{ minHeight: '100%' }}>
          <nav className="d-flex flex-column gap-2 mt-3">
            <Link
              to="/admin"
              className={`text-decoration-none p-2 rounded d-flex align-items-center gap-2 ${
                isActive("/admin") && !isActive("/admin/appointments") && !isActive("/admin/add-doctor") && !isActive("/admin/doctors-list") ? "bg-primary text-white" : "text-dark"
              }`}
            >
              <span>🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link
              to="/admin/appointments"
              className={`text-decoration-none p-2 rounded d-flex align-items-center gap-2 ${
                isActive("/admin/appointments") ? "bg-primary text-white" : "text-dark"
              }`}
            >
              <span>📅</span>
              <span>Appointments</span>
            </Link>
            <Link
              to="/admin/add-doctor"
              className={`text-decoration-none p-2 rounded d-flex align-items-center gap-2 ${
                isActive("/admin/add-doctor") ? "bg-primary text-white" : "text-dark"
              }`}
            >
              <span>➕</span>
              <span>Add Doctor</span>
            </Link>
            <Link
              to="/admin/doctors-list"
              className={`text-decoration-none p-2 rounded d-flex align-items-center gap-2 ${
                isActive("/admin/doctors-list") ? "bg-primary text-white" : "text-dark"
              }`}
            >
              <span>👥</span>
              <span>Doctors List</span>
            </Link>
          </nav>
        </Col>
        {/* Main Content */}
        <Col md={9} lg={10} className="p-4 bg-white">
          {children}
        </Col>
      </div>
    </>
  );
};

export default AdminSidebar;

