import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { useLoaderData, useParams } from "react-router";
import { toast } from 'react-toastify';
import AOS from "aos";
import "aos/dist/aos.css";

const ServiceDetails = () => {
  const [filteredService, setFilteredService] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const { id } = useParams();
  const allServices = useLoaderData();
  // console.log(id, addServices);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
        toast.error("Please fill in all fields!");
      return;
    }
    toast.success("Service booked successfully!");
    setName("");
    setEmail("");
  };

  useEffect(() => {
    const filteredService = allServices.find(
      (service) => service.serviceId == id
    );
    setFilteredService(filteredService);
  }, []);

  // animation
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // trigger only once
    });
  }, []);

  const {
    serviceName,
    providerName,
    providerEmail,
    price,
    slotsAvailable,
    description,
    image,
    category,
    rating
  } = filteredService;
  return (
    <div className="max-w-4xl mx-auto p-5">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden  bg-linear-to-r from-pink-500 via-yellow-400 to-purple-600 p-1">
        <div className="bg-white rounded-xl p-6 flex flex-col md:flex-row gap-6">
          {/* Service Image */}
          <div data-aos="fade-right" className="md:w-1/3">
            <img
              src={image}
              alt={serviceName}
              className="rounded-xl w-full h-full object-cover"
            />
          </div>

          {/* Service Details */}
          <div data-aos="fade-left" className="md:w-2/3 flex flex-col justify-between">
            <div>
              {/*  Heading */}
              <h2 className="text-3xl font-extrabold  bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 mb-12 bg-clip-text text-transparent">
                {serviceName}
              </h2>

              <p className="mt-2 text-gray-600"><span className="text-black font-bold">Description: </span>{description}</p>

              <div className="flex items-center mt-4 gap-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  <FaStar />
                  <span className="font-semibold">{rating}</span>
                </div>
                <div className="text-gray-700">
                  <strong>Price:</strong> ${price}
                </div>
                <div className="text-gray-700">
                  <strong>Slots:</strong> {slotsAvailable}
                </div>
              </div>

              <div className="mt-3 text-gray-500">
                <p>
                  <strong>Provider:</strong> {providerName}
                </p>
                <p>
                  <strong>Email:</strong> {providerEmail}
                </p>
                <p>
                  <strong>Category:</strong> {category}
                </p>
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              <h3 className="text-xl font-semibold">Book Service</h3>
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:scale-105 transition-transform"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
