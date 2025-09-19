import React, { useState } from "react";
import Navbar from "./components/navbar/navbar";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/home";
import Cart from "./pages/cart/cart";
import Placeorder from "./pages/placeorder/placeorder";
import Footer from "./components/footer/footer";
import Signinpopup from "./components/signin/signin";
const App = () => {
  const [showlogin, setShowlogin] = useState(false);
  return (
    <>
      {showlogin ? (
        <Signinpopup
          setShowlogin={setShowlogin}
          showlogin={showlogin}
        ></Signinpopup>
      ) : (
        <></>
      )}
      <div className="app">
        <Navbar setShowlogin={setShowlogin}></Navbar>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Placeorder" element={<Placeorder />} />
        </Routes>
      </div>
      <Footer></Footer>
    </>
  );
};

export default App;
