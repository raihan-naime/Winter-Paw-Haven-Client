import React, { use } from "react";
import { AuthContext } from "../../Provider/AuthContext";
import { Link } from "react-router";
import logo from '../../assets/userDefaultImage.avif'

const Profile = () => {
 const {user} = use(AuthContext);

//  console.log(user.providerData);
 
  const {displayName, photoURL, email} = user || {}
  // console.log(displayName, photoURL, email);
  
  return (
    <div className="flex justify-center  min-h-[70vh] bg-linear-to-tr from-pink-100 via-purple-100 to-blue-100 p-5">
      
        <div class="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-2xl relative overflow-hidden w-full mt-10">
        {/* <div class="absolute top-0 left-0 right-0 h-48 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 opacity-70 blur-3xl -z-10"></div> */}

        <div class="flex flex-col md:flex-row justify-center md:justify-start items-start gap-6 ">
          <div class="">
            
            <img
              src={photoURL || logo}
              alt="User Image"
              class=" w-85 md:w-48 h-48 object-cover rounded-2xl shadow-lg"
            /> 
          </div>

          <div class="flex flex-col justify-between">
            <div class="mb-6">
              <div class="flex items-center gap-2">
                <h2 class="text-3xl font-semibold text-gray-800">
                  {displayName? displayName: 'User Name'}
                </h2>
                
              </div>
              <p class="text-lg text-gray-500 mt-1">
                {email}
              </p>
            </div>

            <div class="flex items-center gap-3 mb-8">
              <Link to={'updateProfile'} class="btn text-white bg-purple-500 rounded-lg">Update Profile</Link>
              
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Profile;
