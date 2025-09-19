import React, { useContext, useState } from "react";
import Fooditemstyle from "./fooditem.module.scss";
import { assets } from "../assests/assets";
import { Storecontext } from "../context/Storecontext";

const Fooditem = ({ id, name, description, price, image }) => {
  const { addTocart, removecartitem, cartitems } = useContext(Storecontext);
  return (
    <div className={Fooditemstyle.fooditem}>
      <div className={Fooditemstyle.fooditemconatiner}>
        <img src={image} alt="" className={Fooditemstyle.itemimg} />
        {!cartitems[id] ? (
          <img
            src={assets.add_icon_white}
            alt=""
            className={Fooditemstyle.itemadd}
            onClick={() => addTocart(id)}
          />
        ) : (
          <div className={Fooditemstyle.fooditemimgcounter}>
            <img
              onClick={() => removecartitem(id)}
              src={assets.remove_icon_red}
              alt=""
            />
            <p>{cartitems[id]}</p>
            <img
              onClick={() => addTocart(id)}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>
      <div className={Fooditemstyle.fooditeminfo}>
        <div className={Fooditemstyle.fooditemrating}>
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <div className={Fooditemstyle.fooditemdescription}>
          <p>{description}</p>
          <p className={Fooditemstyle.price}>${price}</p>
        </div>
      </div>
    </div>
  );
};

export default Fooditem;
