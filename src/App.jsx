import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./Components/Navbar/Navbar";
import ScrollTop from "./Components/ScrollTop/ScrollTop";
import ProgressBar from "./Components/ProgressBar/ProgressBar";
import Loader from "./Components/Loader/Loader";

import Home from "./pages/Home/Home";
import Gallery from "./Components/Gallery/Gallery";
import Destinations from "./Components/Destinations/Destinations";
import Packages from "./Components/Packages/Packages";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Booking from "./Components/Booking/Booking";
import DestinationDetails from "./pages/DestinationDetails/DestinationDetails";
import Payment from "./Components/Payment/Payment";
import Success from "./Components/Success/Success";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <ProgressBar />
      <Navbar />
      <ScrollTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route
          path="/destination/:id"
          element={<DestinationDetails />}
        />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;