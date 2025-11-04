import React, { useState, useEffect } from "react";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StateSection";
import SpecialtiesSection from "../components/SpecialtiesSection";
import HowItWorksSection from "../components/HowItWorkSection";
import TestimonialsSection from "../components/TestimonialSection";
import Footer from "../components/Footer";
import { states, districtsData, specialties } from "../data/mockData";

const Home = ({ onSearch, searchFilters }) => {
  const [selectedState, setSelectedState] = useState(
    searchFilters?.state || ""
  );
  const [selectedDistrict, setSelectedDistrict] = useState(
    searchFilters?.district || ""
  );
  const [selectedSpecialty, setSelectedSpecialty] = useState(
    searchFilters?.specialty || ""
  );
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    if (selectedState) {
      setDistricts(districtsData[selectedState] || []);
      setSelectedDistrict("");
    } else {
      setDistricts([]);
    }
  }, [selectedState]);

  const handleSearch = () => {
    onSearch?.({
      state: selectedState,
      district: selectedDistrict,
      specialty: selectedSpecialty,
    });
  };

  return (
    <>
      <HeroSection
        states={states}
        districts={districts}
        specialties={specialties}
        selectedState={selectedState}
        selectedDistrict={selectedDistrict}
        selectedSpecialty={selectedSpecialty}
        onChangeState={setSelectedState}
        onChangeDistrict={setSelectedDistrict}
        onChangeSpecialty={setSelectedSpecialty}
        onSearch={handleSearch}
      />
      <StatsSection />
      <SpecialtiesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <Footer />
    </>
  );
};

export default Home;
