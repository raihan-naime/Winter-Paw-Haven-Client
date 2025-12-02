import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ExpertCard = ({ expert }) => {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // trigger only once
    });
  }, []);
  return (
    <div className="bg-white border border-purple-500  shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 text-center p-5">
      <img
      data-aos="fade-up"
        src={expert.image}
        alt={expert.name}
        className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
      />
      <h3 data-aos="fade-left" className="text-lg font-bold text-gray-800">{expert.name}</h3>
      <p data-aos="fade-right" className="text-gray-600">{expert.specialty}</p>
      <p data-aos="zoom-out" className="text-gray-500 text-sm mt-1">{expert.email}</p>
    </div>
  );
};

export default ExpertCard;
