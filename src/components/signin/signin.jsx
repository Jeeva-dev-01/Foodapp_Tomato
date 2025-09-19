import React, { useState } from "react";
import Signinstyle from "./signin.module.scss";
import { assets } from "../assests/assets";

const Signinpopup = ({ setShowlogin, showlogin }) => {
  const [heading, setHeading] = useState("Login");
  const [username, setUsername] = useState("");
  const [usermail, setUsermail] = useState("");
  const [userpassword, setUserpassword] = useState("");
  return (
    <div>
      <div className={Signinstyle.signinpopup}>
        <div className={Signinstyle.signinpopupstyle}>
          <form className={Signinstyle.loginpopupcontainer}>
            <div className={Signinstyle.loginpopupheading}>
              <h2>{heading}</h2>
              <img
                src={assets.cross_icon}
                alt=""
                onClick={() => setShowlogin(!showlogin)}
              />
            </div>
            <div className={Signinstyle.loginpopupinput}>
              {heading === "Sign Up" ? (
                <input
                  type="text"
                  name="name"
                  id=""
                  placeholder="Enter the username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              ) : (
                ""
              )}

              <input
                type="email"
                name="email"
                id=""
                placeholder="Enter your email"
                value={usermail}
                onChange={(e) => setUsermail(e.target.value)}
              />
              <input
                type="password"
                name="password"
                id=""
                placeholder="Enter your password"
                value={userpassword}
                onChange={(e) => setUserpassword(e.target.value)}
              />

              <button>
                {heading === "Sign Up" ? "Create account" : "Login"}
              </button>
            </div>
            <div className={Signinstyle.popupcondition}>
              <input type="checkbox" name="" id="" />
              <p>By continuing,I agree to the terms of use & privay policy</p>
            </div>
            <div className={Signinstyle.popupclickhere}>
              {heading === "Login" ? (
                <p>
                  Create new account?
                  <span onClick={() => setHeading("Sign Up")}>Click here</span>
                </p>
              ) : (
                <p>
                  Already have an account?
                  <span onClick={() => setHeading("Login")}>click here</span>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signinpopup;
