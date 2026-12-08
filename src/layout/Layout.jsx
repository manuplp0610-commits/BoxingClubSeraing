import { Outlet } from "react-router-dom";
import Navbar from "../compenents/navbar/Navbar";
import Footer from "../compenents/footer/Footer";

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
