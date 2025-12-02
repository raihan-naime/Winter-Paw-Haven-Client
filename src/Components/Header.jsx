import React from "react";
import Navbar from "./Navbar";
import HeroSlider from "./HeroSlider";

const Header = () => {
  return (
    <div className="md:sticky z-50 top-0">
      <Navbar></Navbar>
    </div>
  );
};

export default Header;
