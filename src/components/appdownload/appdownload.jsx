import React from "react";
import Appdownloadstyle from "./appdownload.module.scss";
import { assets } from "../assests/assets";

const Appdownload = () => {
  return (
    <div>
      <div className={Appdownloadstyle.appdownload} id="appdownload">
        <p>For better Experience Download</p>
        <p>Tomato App</p>
        <div className={Appdownloadstyle.appdownloadpltform}>
          <img src={assets.play_store} alt="" />
          <img src={assets.app_store} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Appdownload;
