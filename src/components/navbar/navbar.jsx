import React, { useState } from "react";
import Navstyle from "./navbar.module.scss";
import { assets } from "../assests/assets";
import { Link } from "react-router-dom";

const Navbar = ({ setShowlogin, se }) => {
  const [menu, setMenu] = useState("home");
  return (
    <div>
      <nav>
        <div className={Navstyle.container}>
          <div className={Navstyle.Navbar}>
            <img src={assets.logo} alt="" className={Navstyle.logo} />
            <ul className={Navstyle.navbarmenu}>
              <Link
                to="/"
                onClick={() => setMenu("home")}
                className={menu === "home" ? Navstyle.active : ""}
              >
                Home
              </Link>
              <a
                href="#myexplore"
                onClick={() => setMenu("menu")}
                className={menu === "menu" ? Navstyle.active : ""}
              >
                Menu
              </a>
              <a
                href="#appdownload"
                onClick={() => setMenu("mobile")}
                className={menu === "mobile" ? Navstyle.active : ""}
              >
                Mobile App
              </a>
              <a
                href="#Myfooter"
                onClick={() => setMenu("contact")}
                className={menu === "contact" ? Navstyle.active : ""}
              >
                Contact Us
              </a>
            </ul>
            <div className={Navstyle.Navbarright}>
              <img src={assets.search_icon} alt="" />
              <div className={Navstyle.additemicon}>
                <Link to="/cart">
                  <img src={assets.basket_icon} alt="" />
                </Link>
                <div className={Navstyle.dot}></div>
              </div>
              <button onClick={() => setShowlogin(true)}>Sign in</button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
