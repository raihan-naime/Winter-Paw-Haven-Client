import React, { use } from "react";
import { AuthContext } from "../Provider/AuthContext";
// import { auth } from "../Firebase/firebase.config";

const UpdateProfile = () => {
  const { UserProfile, user } = use(AuthContext);

  console.log(UserProfile, user);
  
  const handleUpdateProfile = (e) => {
    e.preventDefault()
    const name = e.target.name.value;
    const photo = e.target.photoUrl.value;
    console.log(name, photo);
    
    const updatedData = {
      displayName: name,
      photoURL: photo
    }
    UserProfile(updatedData)
    .then(()=>{
      alert('Profile Updated successfully')
    })
    .catch(e=>{
      console.log(e);
      
    })
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-100 via-purple-100 to-blue-100 p-5">
      <div className="w-full max-w-md border border-gray-300 rounded-2xl shadow-xl bg-white/70 backdrop-blur-sm p-8">
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-center mb-6 bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Update Your Profile
        </h2>

        {/* Form */}
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          {/* name */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Name
            </label>
            <input
              type="text"
              name="name"
              defaultValue={user?.displayName || ''}
              placeholder="Enter your Name"
              required
              className="input input-bordered w-full"
            />
          </div>
          {/* Photo url */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Photo Url
            </label>
            <input
              type="text"
              name="photoUrl"
              defaultValue={user?.photoURL || ''}
              placeholder="Enter your Photo Url"
              required
              className="input input-bordered w-full"
            />
          </div>

          <button
            
            type="submit"
            className="btn w-full bg-linear-to-r from-pink-500 to-purple-600 border-none text-white hover:opacity-90"
          >
            Update
          </button>

          {/* {error && <p className="text-red-500 text-sm">{error}</p>} */}
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
