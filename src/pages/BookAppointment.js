import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Alert } from "react-bootstrap";
import BookingForm from "../components/BookingForm";
import { doctorsData } from "../data/mockData";
import { getDoctors } from "../utils/localStorageHelpers";

const BookAppointment = ({ onBookAppointment }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const list = getDoctors() || doctorsData;
  const doctor = list.find((d) => d.id === parseInt(id));

  if (!doctor) {
    return <Alert variant="danger">Doctor not found!</Alert>;
  }

  const handleBook = (appointmentData) => {
    onBookAppointment?.(appointmentData);
    setTimeout(() => {
      navigate("/appointments");
    }, 2000);
  };

  return <BookingForm doctor={doctor} onBook={handleBook} />;
};

export default BookAppointment;
