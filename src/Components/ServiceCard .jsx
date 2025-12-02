import React, { useEffect } from "react";
import { AiFillStar } from "react-icons/ai";
import { Link } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const ServiceCard = ({ service }) => {
    // console.log(service);
      useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // trigger only once
    });
  }, []);
    
  return (
    <div className=" bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      {/* Service Image */}
      <img
      data-aos="fade-up"
        src={service.image}
        alt={service.serviceName}
        className="w-full h-48 rounded-lg object-cover"
      />

      {/* Card Content */}
      <div className="p-5">
        {/* Service Name */}
        <h2 data-aos="fade-left" className="font-bold h-10 text-gray-800 mb-2">
          {service.serviceName}
        </h2>

        {/* Rating and Price */}
        <div data-aos="zoom-in" className="flex items-center justify-between mb-4">
          <span className="text-yellow-500  flex items-center">
            {/* {'⭐'.repeat(Math.floor(service.rating))} {service.rating.toFixed(1)} */}
            {Array.from({ length: Math.floor(service.rating) }).map((_, i) => (
              <AiFillStar key={i}></AiFillStar>
            ))}
            <span className="ml-5 font-medium">{service.rating}</span>
          </span>
          <span className="text-gray-700 font-semibold">${service.price}</span>
        </div>

        {/* View Details Button */}
        <button className="btn w-full animate__animated animate__bounceInDown">
          <Link to={`/serviceDetails/${service.serviceId}`}>
            <span className="text-xl font-bold bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              View Details
            </span>
          </Link>
        </button>
      </div>

    </div>
  );
};

export default ServiceCard;
