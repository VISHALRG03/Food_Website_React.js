import React, { useState } from "react";
// import './index.css'
import { BrowserRouter } from "react-router-dom";
import { Routes } from "react-router-dom";
import { Router } from "react-router-dom";
import { Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

const App = () => {
  let [cart, setCart] = useState([]);
  return (
    <BrowserRouter>
      <Navbar cart={cart} setCart={setCart} />

      <Routes>
        <Route path="/" element={<Home cart={cart} setCart={setCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
