import React, { useEffect } from "react";
import { Snowflake, Shield, Heart } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const WhyWinterCare = () => {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // trigger only once
    });
  }, []);
  return (
    <section className="relative my-20  py-20 px-6 bg-linear-to-r from-pink-500 via-purple-500 to-yellow-500 overflow-hidden">
      {/* Frosted overlay */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
    
      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center text-white space-y-10">
        {/* linear Title */}
        <h2 data-aos="zoom-in" className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-yellow-300 via-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-md ">
          Why Winter Care Matters ❄️
        </h2>

        <p  className="max-w-3xl animate__animated animate__bounceInDown mx-auto text-lg opacity-90">
          Just like humans, pets need extra love and protection during winter.
          Explore how warmth, grooming, and nutrition keep your furry friend happy and healthy
          even in the coldest months.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {/* Card 1 */}
          <div data-aos="fade-right" className="group p-6 rounded-2xl bg-white/10 border-2 border-transparent bg-clip-padding hover:border-linear-to-r hover:from-pink-500 hover:via-purple-500 hover:to-yellow-400 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-pink-200/30">
            <div className="flex justify-center mb-4">
              <Snowflake size={50} className="text-yellow-300 group-hover:rotate-180 transition-transform duration-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">Warmth & Comfort</h3>
            <p className="opacity-90">
              Keep your pets cozy with winter clothes and warm bedding designed to retain body heat.
            </p>
          </div>

          {/* Card 2 */}
          <div data-aos="fade-up" className="group p-6 rounded-2xl bg-white/10 border-2 border-transparent bg-clip-padding hover:border-linear-to-r hover:from-pink-500 hover:via-purple-500 hover:to-yellow-400 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-purple-200/30">
            <div className="flex justify-center mb-4">
              <Shield size={50} className="text-yellow-300 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">Health Protection</h3>
            <p className="opacity-90">
              Regular vet visits, paw care, and hydration prevent frostbite and other winter issues.
            </p>
          </div>

          {/* Card 3 */}
          <div data-aos="fade-left" className="group p-6 rounded-2xl bg-white/10 border-2 border-transparent bg-clip-padding hover:border-linear-to-r hover:from-pink-500 hover:via-purple-500 hover:to-yellow-400 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-yellow-200/30">
            <div className="flex justify-center mb-4">
              <Heart size={50} className="text-yellow-300 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">Love & Bonding</h3>
            <p className="opacity-90">
              Cozy walks and cuddles in winter deepen your bond and keep both you and your pet joyful.
            </p>
          </div>
        </div>
      </div>

      
    </section>
  );
};

export default WhyWinterCare;
