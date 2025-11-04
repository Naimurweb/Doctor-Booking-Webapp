// src/utils/localStorageHelpers.js

export function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}

export function setUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

export function getAuth() {
  return JSON.parse(localStorage.getItem("auth") || '{"isLoggedIn": false}');
}

export function setAuth(auth) {
  localStorage.setItem("auth", JSON.stringify(auth));
}

// Appointments helpers
export function getAppointments() {
  return JSON.parse(localStorage.getItem("appointments") || "[]");
}

export function setAppointments(appointments) {
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

// Doctors (admin-managed) - optional override of mock data
export function getDoctors() {
  return JSON.parse(localStorage.getItem("doctors") || "null");
}

export function setDoctors(doctors) {
  localStorage.setItem("doctors", JSON.stringify(doctors));
}
