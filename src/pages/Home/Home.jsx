import { useState } from "react";

import Hero from "../../Components/Hero/Hero";
import Search from "../../Components/Search/Search";
import Statistics from "../../Components/Statistics/Statistics";
import Destinations from "../../Components/Destinations/Destinations";
import Features from "../../Components/Features/Features";
import Packages from "../../Components/Packages/Packages";
import Gallery from "../../Components/Gallery/Gallery";
import About from "../../Components/About/About";
import Testimonials from "../../Components/Testimonials/Testimonials";
import Contact from "../../Components/Contact/Contact";
import Footer from "../../Components/Footer/Footer";
import FAQ from "../../Components/FAQ/FAQ";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Hero />

      <Search
        search={search}
        setSearch={setSearch}
      />

      <Statistics />

      <Destinations
        search={search}
      />

      <Features />
      <Packages />
      <Gallery />
      <About />
      <Testimonials />
      <Contact />
      <FAQ />
      <Footer />
    </>
  );
}

export default Home;