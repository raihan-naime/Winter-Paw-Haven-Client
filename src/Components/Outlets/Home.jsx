import React from "react";
import HeroSlider from "../HeroSlider";
import { useLoaderData } from "react-router";
import ServiceCard from "../ServiceCard ";
import WinterTips from "../winterTips ";
import MeetOurVets from "../MeetOurVets ";
import WhyWinterCare from "../WhyWinterCare ";

const Home = () => {
  const allServices = useLoaderData();
  // console.log(data);

  return (
    <div className="">
      <HeroSlider></HeroSlider>

      <section className="grid my-15  mx-auto gap-5 md:grid-cols-12">
        <section className="col-span-12">
          <div className=" grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 my-20 gap-5">
            {allServices.map((service) => (
              <ServiceCard
                key={service.serviceId}
                service={service}
              ></ServiceCard>
            ))}
          </div>
        </section>
      </section>

      <MeetOurVets></MeetOurVets>
      <WhyWinterCare></WhyWinterCare>
      <WinterTips></WinterTips>
    </div>
  );
};

export default Home;
