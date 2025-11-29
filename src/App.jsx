import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from './pages/Home';
import {ProductPage} from "./pages/Productpage";
import {Contact} from "./pages/Contact";
import {Cart} from "./pages/Cart";
import { Navbar } from "./components/Navbar";
import Footer from "./components/Footer";
import axios from "axios";
import About from "./pages/About";
import SinglePage from "./pages/SinglePage";


function App() {
   const [location, setLocation] = useState()
    const [openDropdown, setOpenDropDown] = useState(false);
  const getLocation = async () =>{
navigator.geolocation.getCurrentPosition(async pos => {
    const { latitude, longitude } = pos.coords;
    // console.log(latitude, longitude);

    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`;
    try {
      const location = await axios.get(url);
      const exactLocation = location.data.address
      setLocation(exactLocation);
      setOpenDropDown(false);
      // console.log(exactLocation);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  })
}

   useEffect(() => {
      getLocation();
    }, []);
  return (
    <BrowserRouter>
    <Navbar location={location}  getLocation={getLocation} openDropdown={openDropdown} setOpenDropDown={setOpenDropDown}/>
      <Routes>
        <Route path="/" element={<Home />}> </Route>
        <Route path="/product" element={<ProductPage />} > </Route>
        <Route path="/contact" element={<Contact />} > </Route>
        <Route path="/cart" element={< Cart/>} > </Route>
        <Route path="/about" element={< About/>} />
        <Route path="/Product/:id" element={< SinglePage/>} />
      </Routes>
       <Footer />
    </BrowserRouter>
  );
}

export default App;
