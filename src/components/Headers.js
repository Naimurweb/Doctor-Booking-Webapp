import React, { useState } from "react";
import { Navbar, Nav, Container, Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import AdminLoginModal from "./AdminLoginModal";

// Props: auth (object), onLogout (function)
const Header = ({ auth, onLogout }) => {
  // If logged in, show user's name and role; otherwise, show Login/Register
  const userName = auth?.userData?.name;
  const userRole = auth?.role;
  const [showAdminModal, setShowAdminModal] = useState(false);

  const handleAdminPanelClick = (e) => {
    e.preventDefault();
    // If already logged in as admin, redirect directly
    if (auth?.role === "admin") {
      window.location.href = "/admin";
      return;
    }
    // Otherwise, show login modal
    setShowAdminModal(true);
  };

  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">
           FASTDOC
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/doctors">
              Doctors
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About
            </Nav.Link>
            <Nav.Link as={Link} to="/contact">
              Contact
            </Nav.Link>
            {/* My Appointments removed from main nav; available in dropdown when logged in */}
            {auth?.role === "doctor" && (
              <Nav.Link as={Link} to="/doctor">Doctor</Nav.Link>
            )}
            {/* Show Admin Panel button always, except when admin is logged in */}
            {auth?.role !== "admin" && (
              <Nav.Link
                href="#"
                onClick={handleAdminPanelClick}
                className="rounded-pill px-3 py-1 ms-2"
                style={{
                  border: '1px solid #ddd',
                  backgroundColor: '#f8f9fa',
                  color: '#000',
                  textDecoration: 'none',
                  display: 'inline-block',
                  cursor: 'pointer'
                }}
              >
                Admin Panel
              </Nav.Link>
            )}
            <AdminLoginModal show={showAdminModal} onHide={() => setShowAdminModal(false)} />

            {/* Show Login/Register if not logged in */}
            {!auth?.isLoggedIn && (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}

            {/* If logged in, show profile dropdown and logout */}
            {auth?.isLoggedIn && (
              <Dropdown align="end" className="ms-2">
                <Dropdown.Toggle variant="outline-primary" id="dropdown-basic">
                  {userName || "Account"}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item disabled className="text-muted small">
                    Role: {userRole === "doctor" ? "Doctor" : userRole === "admin" ? "Admin" : "User"}
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={onLogout} className="text-danger">
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
