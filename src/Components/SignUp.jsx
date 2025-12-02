import React, { use, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthContext";
import { toast } from "react-toastify";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  const { createUser, signInWithGoogle, UserProfile, setUser } =
    use(AuthContext);
  const navigate = useNavigate();

  const handleCreateUser = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const photoUrl = form.photoUrl.value;
    const email = form.email.value;
    const password = form.password.value;

    // console.log(name, photoUrl, email, password);

    // password validation
    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter.");
      return;
    } else if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter.");
      return;
    } else if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    // console.log({name, photoUrl, email, password});
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        
        toast.success("Signed Up");
        navigate("/");
        // update profile
        const profile = {
          displayName: name,
          photoURL: photoUrl,
        };
        UserProfile(user, profile)
          .then(() => {
            toast.success("Auto Updated Profile");
            setUser({...user, ...profile});
          })
          .catch((e) => {
            console.log(e);
            setUser(user);
            toast.error(e);
          });
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then(() => {
        // console.log(result.user);
        toast.success("Signed Up");
        navigate("/");
      })
      .catch((e) => {
        // console.log(e.message);
        toast.error(e.message);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-100 via-purple-100 to-blue-100 p-5">
      <div className="w-full max-w-md border border-gray-300 rounded-2xl shadow-xl bg-white/70 backdrop-blur-sm p-8">
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-center mb-6 bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Winter Paw Haven
        </h2>

        <h3 className="text-xl font-semibold text-center mb-4">Sign Up</h3>

        {/* Form */}
        <form onSubmit={handleCreateUser} className="space-y-4">
          {/* name */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              required
              className="input input-bordered w-full"
            />
          </div>
          {/* Photo */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Photo URL
            </label>
            <input
              type="text"
              name="photoUrl"
              placeholder="Enter your email"
              required
              className="input input-bordered w-full"
            />
          </div>
          {/* email */}
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="input input-bordered w-full"
            />
          </div>
          {/* password */}
          <div className="relative">
            <label className="block mb-1 font-semibold  text-gray-700">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              required
              className="input input-bordered w-full"
            />
            <div
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-10 right-5"
            >
              {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </div>
          </div>

          {/* {error && <p className="text-red-500 text-sm">{error}</p>} */}

          <button
            type="submit"
            className="btn w-full bg-linear-to-r from-pink-500 to-purple-600 border-none text-white hover:opacity-90"
          >
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="divider">OR</div>

        {/* Google Login */}
        <button
          onClick={handleGoogleSignIn}
          className="btn w-full border border-gray-300 flex items-center justify-center gap-2 bg-white hover:bg-gray-100"
        >
          <FcGoogle size={22} />
          <span>Continue with Google</span>
        </button>

        {/* Login Link */}
        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-pink-500 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
