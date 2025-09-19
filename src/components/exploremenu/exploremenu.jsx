import React from "react";
import Exploremenustyle from "./exploremenu.module.scss";
import { menu_list } from "../assests/assets";

const Exploremenu = ({ category, setCategory }) => {
  return (
    <div>
      <main>
        <div className={Exploremenustyle.exploremenu} id="myexplore">
          <h1>Explore our Menu</h1>
          <p className={Exploremenustyle.exploremenutest}>
            Choose from a diverse menu featuring a delectable array of dishes,
            Our mission is to satisfy your cravings and elevate dining
            experience,one delicious meal at a time.
          </p>
          <div className={Exploremenustyle.Exploremenulist}>
            {menu_list.map((item, index) => {
              return (
                <div
                  key={index}
                  className={Exploremenustyle.exploremenulistitem}
                  onClick={() =>
                    setCategory((currval) =>
                      currval === item.menu_name ? "All" : item.menu_name
                    )
                  }
                >
                  <img
                    className={
                      category === item.menu_name ? Exploremenustyle.active : ""
                    }
                    src={item.menu_image}
                    alt=""
                  />
                  <p>{item.menu_name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Exploremenu;
