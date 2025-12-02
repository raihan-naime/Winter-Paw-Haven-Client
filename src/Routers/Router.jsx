import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Components/Outlets/Home";
import Services from "../Components/Outlets/Services";
import Profile from "../Components/Outlets/Profile";
import ServiceDetails from "../Components/ServiceDetails";
import PrivateRouter from "./PrivateRouter";
import AuthLayout from "../Layouts/AuthLayout";
import Register from "../Components/SignUp";
import Login from "../Components/Login";
import ForgotPasswordForm from "../Components/ForgotPasswordForm";
import UpdateProfile from "../Components/UpdateProfile";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/allData.json"),
      },
      {
        path: "services",
        Component: Services,
      },
      {
        path: "profile",
        Component: Profile,
      },
      {
        path: "/serviceDetails/:id",
        element: <ServiceDetails></ServiceDetails>,
        loader: () => fetch("/allData.json"),
      },
      {
        path: "profile/updateProfile",
        Component: UpdateProfile,
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/register",
        Component: Register,
      },
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "login/auth/forgotPasswordForm",
        Component: ForgotPasswordForm,
      },
    ],
  },
]);

export default router;
