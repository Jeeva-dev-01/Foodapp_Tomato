import React, { useState } from "react";
import Homestyle from "./home.module.scss";
import Header from "../../components/header/header";
import Exploremenu from "../../components/exploremenu/exploremenu";
import Foodisplay from "../../components/fooddisplay/foodisplay";
import Appdownload from "../../components/appdownload/appdownload";
import { Outlet } from "react-router-dom";

const Home = () => {
  const [category, setCategory] = useState("All");
  return (
    <div>
      <Header></Header>
      <Exploremenu category={category} setCategory={setCategory}></Exploremenu>
      <Foodisplay category={category}></Foodisplay>
      <Appdownload></Appdownload>
    </div>
  );
};

export default Home;
