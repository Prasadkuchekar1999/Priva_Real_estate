import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Homepage } from "./components/Homepage";
import { AboutUs } from "./components/AboutUs";
import { Services } from "./components/Services";
import { ContactUs } from "./components/ContactUs";
import { AdminLogin } from "./components/AdminLogin";
import { AdminDashboard } from "./components/AdminDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Homepage },
      { path: "about", Component: AboutUs },
      { path: "services", Component: Services },
      { path: "contact", Component: ContactUs },
    ],
  },
  {
    path: "/admin",
    Component: AdminLogin,
  },
  {
    path: "/admin/dashboard",
    Component: AdminDashboard,
  },
]);
