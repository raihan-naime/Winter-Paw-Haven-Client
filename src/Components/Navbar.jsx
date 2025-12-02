import React, { use, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthContext";
import { toast } from "react-toastify";
import logo from "../assets/userDefaultImage.avif";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const [isEntered, setIsEntered] = useState(false);

  // console.log(user);
  const handleSignOut = () => {
    logOut()
      .then(() => {
        toast.success("Logged Out");
      })
      .catch((e) => {
        console.log(e);
        toast.error(e.message);
      });
  };

  const links = (
    <>
      <li className="hover:text-pink-500">
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li className="hover:text-pink-500">
        <NavLink to={"/services"}>Services</NavLink>
      </li>
      <li className="hover:text-pink-500">
        <NavLink to={"/profile"}>My Profile</NavLink>
      </li>
    </>
  );

  return (
    <nav className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className=" btn-ghost text-xl">
          <h1 className="text-xl font-bold bg-linear-to-l from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Winter Paw Haven
          </h1>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <div className="flex gap-5 items-center">
          <div className="avatar">
            <div className="ring-primary ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
              <img
                className="relative"
                src={`${user?.photoURL || logo}`}
                alt="User Image"
                onMouseEnter={() => setIsEntered(true)}
                onMouseLeave={() => setIsEntered(false)}
              />
            </div>
            <div
              className={`absolute top-12 bg-purple-800 text-white text-sm px-3 py-1 w-30 h-12 rounded-md shadow-md transition-all duration-300 whitespace-nowrap
                ${
                  isEntered
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }
              `}
            >
              {isEntered && (
                <p className="text-center mt-2">
                  {user?.displayName || "User Name"}
                </p>
              )}
            </div>
          </div>
          {user ? (
            <Link onClick={handleSignOut} to={"/auth/login"} className="btn">
              <span className="text-xl font-bold bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Sign Out
              </span>
            </Link>
          ) : (
            <Link to={"/auth/login"} className="btn">
              <span className="text-xl font-bold bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Log In
              </span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
