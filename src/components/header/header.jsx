import React from "react";
import Headerstyle from "./header.module.scss";

const Header = () => {
  return (
    <div>
      <header>
        <div className={Headerstyle.header}>
          <div className={Headerstyle.headercontents}>
            <h2 className={Headerstyle.Heading}>
              Order your favourite food here
            </h2>
            <p className={Headerstyle.paracontent}>
              Choose from a diverse menu featuring a delectable array of dishes
              crafted with the finest ingredients and culinary expertidse.Our
              mission is to satisfy your craving and elevate your dining
              expercience, one delicious meal at a time.
            </p>
            <button>View Menu</button>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
