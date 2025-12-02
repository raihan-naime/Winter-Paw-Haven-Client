import React, { useEffect } from "react";
import { FaSnowflake, FaFire, FaAppleAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const winterTips = [
  {
    id: 1,
    icon: <FaSnowflake size={30} />,
    title: "Keep Pets Warm",
    description:
      "Dress your pets in cozy winter outfits to maintain body heat.",
  },
  {
    id: 2,
    icon: <FaFire size={30} />,
    title: "Indoor Comfort",
    description: "Provide warm bedding and avoid cold floors for small pets.",
  },
  {
    id: 3,
    icon: <FaAppleAlt size={30} />,
    title: "Healthy Diet",
    description:
      "Feed pets nutritious food to keep their immune system strong.",
  },
  {
    id: 4,
    icon: <FaSnowflake size={30} />,
    title: "Avoid Frostbite",
    description: "Limit outdoor time and check paws for ice or salt residue.",
  },
];

const WinterTips = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // trigger only once
    });
  }, []);
  return (
    <section data-aos="zoom-in" className="py-16 my-10  bg-linear-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl animate__animated animate__bounceInDown font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 mb-12">
          Winter Care Tips for Pets
        </h2>

        <div data-aos="fade-up" className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {winterTips.map((tip) => (
            <div
              key={tip.id}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div data-aos="zoom-in" className="text-purple-500 mb-4">{tip.icon}</div>
              <h3 data-aos="fade-left" className="text-xl font-semibold mb-2">{tip.title}</h3>
              <p data-aos="fade-right" className="text-gray-600">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
};

export default WinterTips;
