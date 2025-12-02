import React, { use } from "react";
import { AuthContext } from "../Provider/AuthContext";
import { toast } from "react-toastify";

const ForgotPasswordForm = () => {
  const { email, resetPassword } = use(AuthContext);
 
  // console.log(email, resetPassword);

  const handleForm = (event) => {
    event.preventDefault();
    console.log('hi');
    
    resetPassword(email)
      .then(() => {
        toast.success("Check Your Email to Reset Your Password");
        window.location.href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox"
        
      })
      .catch((error) => {
        const errorCode = error.code;
        toast.error(errorCode);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-100 via-purple-100 to-blue-100 p-5">
      <div className="w-full max-w-md border border-gray-300 rounded-2xl shadow-xl bg-white/70 backdrop-blur-sm p-8">
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-center mb-6 bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Forgot Password Form
        </h2>
        {/* Form */}
        <form onSubmit={handleForm} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              defaultValue={email && email}
              required
              className="input input-bordered w-full"
            />
          </div>
          <button
            type="submit"
            className="btn w-full bg-linear-to-r from-pink-500 to-purple-600 border-none text-white hover:opacity-90"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
