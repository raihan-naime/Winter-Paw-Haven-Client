import { Link, useLocation, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { use, useRef, useState } from "react";
import { AuthContext } from "../Provider/AuthContext";
import { toast } from "react-toastify";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";



const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { signInWithEmail, signInWithGoogle, setEmail } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const emailRef = useRef();
  // console.log(emailRef.current);

  const handleSignIn = (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    // console.log({email, password});
    // setEmail(email)
    signInWithEmail(email, password)
      .then(() => {
        // console.log(result.user);
        toast.success("Successfully Logged In");
        location.state ? navigate(location.state) : navigate("/");
      })
      .catch((e) => {
        console.log(e);
        toast.error(e.message);
      });
  };

  const handleForgotPass = () => {
    const userEmail = emailRef.current.value;

    setEmail(userEmail);
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then(() => {
        // console.log(result.user);
        toast.success("Signed Up");
        location.state ? navigate(location.state) : navigate("/");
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

        <h3 className="text-xl font-semibold text-center mb-4">Login</h3>

        {/* Form */}
        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              ref={emailRef}
              placeholder="Enter your email"
              required
              className="input input-bordered w-full"
            />
          </div>

          <div className="relative">
            <label className="block mb-1 font-semibold text-gray-700">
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

          <div className="text-right">
            <Link
              onClick={handleForgotPass}
              to="auth/forgotPasswordForm"
              className="text-sm text-pink-500 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* {error && <p className="text-red-500 text-sm">{error}</p>} */}

          <button
            type="submit"
            className="btn w-full bg-linear-to-r from-pink-500 to-purple-600 border-none text-white hover:opacity-90"
          >
            Login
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

        {/* Register Link */}
        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/auth/register" className="text-pink-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
