import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

import Header from "./components/Headers";
import Home from "./pages/Home";
import DoctorDetails from "./pages/DoctorDetails";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import DoctorsList from "./components/DoctorsList";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddDoctor from "./pages/admin/AddDoctor";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminDoctorsList from "./pages/admin/DoctorsList";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import About from "./pages/About";
import Contact from "./pages/Contact";

import { doctorsData } from "./data/mockData";
import { getUsers, setUsers, getAuth, setAuth, getAppointments as lsGetAppointments, setAppointments as lsSetAppointments } from "./utils/localStorageHelpers";

function AppContent() {
  // USERS (patients and doctors)
  const [users, setUsersState] = useState(getUsers());
  // AUTH state
  const [auth, setAuthState] = useState(getAuth());
  // Doctor search
  const [searchFilters, setSearchFilters] = useState({
    state: "",
    district: "",
    specialty: "",
  });
  // Appointments (persisted)
  const [appointments, setAppointments] = useState(lsGetAppointments());

  // Persist on mount
  useEffect(() => {
    setUsersState(getUsers());
    setAuthState(getAuth());
    setAppointments(lsGetAppointments());
  }, []);

  // Helper to sync users with localStorage
  const updateUsers = (newUsers) => {
    setUsersState(newUsers);
    setUsers(newUsers);
  };

  // Helper to sync auth with localStorage
  const updateAuth = (newAuth) => {
    setAuthState(newAuth);
    setAuth(newAuth);
  };

  // Registration
  const handleRegister = (form) => {
    const exists = users.find((u) => u.email === form.email && u.role === form.role);
    if (exists) {
      alert("User/Doctor already registered with this email and role!");
      return;
    }
    const newUsers = [...users, form];
    updateUsers(newUsers);
  };

  // Login
  const handleLogin = (user) => {
    updateAuth({ isLoggedIn: true, role: user.role, userData: user });
  };

  // Logout
  const handleLogout = () => {
    updateAuth({ isLoggedIn: false });
  };

  // Doctor search filters
  const handleSearch = (filters) => {
    setSearchFilters(filters);
  };

  // Book appointment
  const handleBookAppointment = (appointmentData) => {
    const enriched = {
      ...appointmentData,
      status: "pending",
      createdAt: Date.now(),
      patientEmail: auth?.userData?.email || appointmentData.email,
    };
    const next = [...appointments, enriched];
    setAppointments(next);
    lsSetAppointments(next);
  };

  const handleCancelAppointment = (appointmentId) => {
    const next = appointments.map((a) =>
      a.appointmentId === appointmentId ? { ...a, status: "cancelled" } : a
    );
    setAppointments(next);
    lsSetAppointments(next);
  };

  // Check if current route is admin route
  const isAdminRoute = window.location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Header auth={auth} onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/"
          element={<Home onSearch={handleSearch} searchFilters={searchFilters} />}
        />
        <Route
          path="/doctors"
          element={
            <DoctorsList
              doctors={doctorsData}
              selectedState={searchFilters.state}
              selectedDistrict={searchFilters.district}
              selectedSpecialty={searchFilters.specialty}
            />
          }
        />
        <Route path="/doctor/:id" element={<DoctorDetails />} />
        <Route
          path="/book/:id"
          element={<BookAppointment onBookAppointment={handleBookAppointment} />}
        />
        <Route
          path="/appointments"
          element={
            auth?.isLoggedIn ? (
              <MyAppointments appointments={appointments} onCancel={handleCancelAppointment} />
            ) : (
              <Login users={users} onLogin={handleLogin} />
            )
          }
        />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/appointments" element={<AdminAppointments />} />
        <Route path="/admin/add-doctor" element={<AddDoctor />} />
        <Route path="/admin/doctors-list" element={<AdminDoctorsList />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        <Route path="/doctor/profile" element={<DoctorProfile />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/login"
          element={<Login users={users} onLogin={handleLogin} />}
        />
        <Route
          path="/register"
          element={<Register onRegister={handleRegister} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  return <AppContent />;
}

export default App;
