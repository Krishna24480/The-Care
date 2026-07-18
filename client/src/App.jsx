import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Home from "./component/Home";
import Navbar from "./component/Navbar";
import About from "./component/About";
import Contact from "./component/Contact";
import Service from "./component/Service";
import Price from "./component/Price";
import Booking from "./component/Booking";
import Thank from "./component/Thank";

import Admin from "./component/Admin";
import AdminLogin from "./component/AdminLogin";
import ProtectedRoute from "./component/ProtectedRoute";

import "./App.css";

function Layout() {
  const location = useLocation();

  // Hide navbar on these routes
  const hideNavbar =
    location.pathname === "/booking" ||
    location.pathname === "/thankyou" ||
    location.pathname === "/admin" ||
    location.pathname === "/admin-login";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/service" element={<Service />} />
        <Route path="/price" element={<Price />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/thankyou" element={<Thank />} />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        {/* Protected Admin Route */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;