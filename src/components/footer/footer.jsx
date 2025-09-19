import React from "react";
import Footerstyle from "./footer.module.scss";
import { assets } from "../assests/assets";

const Footer = () => {
  return (
    <div className={Footerstyle.Footer} id="Myfooter">
      <footer className={Footerstyle.footercontent}>
        <div className={Footerstyle.footercontetentleft}>
          <img src={assets.logo} alt="" />
          <p>Delivering Freshness, One Bite at a Time.</p>
          <div className={Footerstyle.socialicon}>
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
          </div>
        </div>
        <div className={Footerstyle.footercenter}>
          <h2>Company</h2>
          <ul className={Footerstyle.fooduilist}>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className={Footerstyle.footerright}>
          <h2>GET IN TOUCH</h2>
          <ul className={Footerstyle.foodleftuilist}>
            <li>+1-212-456-7890</li>
            <li>contact@tomato.com</li>
          </ul>
        </div>
      </footer>
      <hr />
      <p className={Footerstyle.footercopyright}>
        Copyright 2024 © Tomato.com - All Right Reserved.
      </p>
    </div>
  );
};

export default Footer;
