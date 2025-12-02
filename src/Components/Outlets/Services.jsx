// src/Components/Service.jsx
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Service = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // trigger only once
    });
  }, []);

  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl mt-10 font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 mb-12 animate__animated animate__bounceInDown ">
          Our Winter Service
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            className="p-6  bg-white rounded-2xl shadow-lg hover:shadow-2xl transition"
            data-aos="fade-up"
          >
            <img
              src="https://i.ibb.co/Xf8y46vR/image.png"
              alt="Grooming"
              className="rounded-xl h-100 object-cover w-full mb-4"
            />
            <h3 className="text-2xl font-semibold mb-2">Pet Grooming</h3>
            <p className="text-gray-600">
              Keep your furry friend clean and cozy during winter with our
              gentle grooming care.
            </p>
          </div>

          <div
            className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition"
            data-aos="zoom-in"
          >
            <img
              src="https://i.ibb.co/MyTQK364/image.png"
              alt="Clothing"
              className="rounded-xl w-full  h-100 object-cover mb-4"
            />
            <h3 className="text-2xl font-semibold mb-2">Winter Clothing</h3>
            <p className="text-gray-600">
              Explore cozy and stylish winter outfits designed to keep your pets
              warm.
            </p>
          </div>

          <div
            className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition"
            data-aos="fade-down"
          >
            <img
              src="https://i.ibb.co/1t8RJCmz/image.png"
              alt="Care"
              className="rounded-xl  h-100 object-cover mb-4"
            />
            <h3 className="text-2xl font-semibold mb-2">Health & Safety</h3>
            <p className="text-gray-600">
              Access trusted advice and local vet support for a safe, healthy
              winter.
            </p>
          </div>
        </div>
      </div>

      {/* test */}
      {/* <div>
      <h1 data-aos="fade-up">Welcome to My Home Page</h1>
      <p data-aos="fade-left" data-aos-delay="200">
        This is a smooth scroll animation using AOS.
      </p>
      <div data-aos="zoom-in" data-aos-delay="400">
        Some more content here
      </div>
    </div> */}
    </section>
  );
};

export default Service;
