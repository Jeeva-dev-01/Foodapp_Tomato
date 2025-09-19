import React from "react";
import { useContext } from "react";
import { Storecontext } from "../context/Storecontext";
import Foosdisplaystyle from "./fooddisplay.module.scss";
import Fooditem from "../fooditem/fooditem";

const Foodisplay = ({ category }) => {
  const { food_list } = useContext(Storecontext);
  return (
    <div>
      <div className={Foosdisplaystyle.fooddisplay}>
        <h2>Top Dishes near you</h2>
        <div className={Foosdisplaystyle.fooddisplaylist}>
          {food_list.map((item, index) => {
            if (category === "All" || category === item.category) {
              return (
                <Fooditem
                  key={index}
                  name={item.name}
                  id={item._id}
                  price={item.price}
                  image={item.image}
                  description={item.description}
                ></Fooditem>
              );
            }
          })}
        </div>
      </div>
    </div>
  );
};

export default Foodisplay;
