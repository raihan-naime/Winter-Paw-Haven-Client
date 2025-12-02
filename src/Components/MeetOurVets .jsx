import React, { useEffect } from "react";
import ExpertCard from "./ExpertCard";
import AOS from "aos";
import "aos/dist/aos.css";


const experts = [
  {
    id: 1,
    name: "Dr. Sarah Williams",
    specialty: "Canine Specialist",
    image: "https://i.ibb.co/Cs28SRjg/image.png",
    email: "sarah@vetcare.com"
  },
  {
    id: 2,
    name: "Dr. James Brown",
    specialty: "Feline Specialist",
    image: "https://i.ibb.co/8gkbdCpT/image.png",
    email: "james@vetcare.com"
  },
  {
    id: 3,
    name: "Dr. Emily Clark",
    specialty: "Exotic Pets",
    image: "https://i.ibb.co/tPbm5THD/image.png",
    email: "emily@vetcare.com"
  },
  {
    id: 4,
    name: "Dr. Michael Lee",
    specialty: "General Veterinary",
    image: "https://i.ibb.co/svVMynCj/image.png",
    email: "michael@vetcare.com"
  }
];

const MeetOurVets = () => {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // trigger only once
    });
  }, []);
  return (
    <section className="py-12 my-10  bg-gray-50">
      <div className="container mx-auto px-5">
        <h2 className="text-4xl animate__animated animate__bounceInDown font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 mb-12">
          Meet Our Expert Vets
        </h2>
        <div data-aos="zoom-in" className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-6">
          {experts.map((expert) => (
            <ExpertCard key={expert.id} expert={expert} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurVets;
