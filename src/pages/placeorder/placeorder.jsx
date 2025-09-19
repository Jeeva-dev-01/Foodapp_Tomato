import React, { useContext } from "react";
import Placeorderstyle from "./placeorder.module.scss";
import { Storecontext } from "../../components/context/Storecontext";

const Placeorder = () => {
  const { gettotalcardamount } = useContext(Storecontext);
  return (
    <div>
      <form className={Placeorderstyle.place_order}>
        <div className={Placeorderstyle.place_order_left}>
          <p className={Placeorderstyle.title}>Delivery information</p>
          <div className={Placeorderstyle.multifields}>
            <input type="text" placeholder="First name" />
            <input type="text" name="" placeholder="Last Name" />
          </div>
          <div className={Placeorderstyle.multifields}>
            <input type="email" name="" id="" placeholder="Email Address" />
            <input type="text" name="" id="" placeholder="Streests" />
          </div>
          <div className={Placeorderstyle.multifields}>
            <input type="text" name="" id="" placeholder="city" />
            <input type="text" name="" id="" placeholder="State" />
          </div>
          <div className={Placeorderstyle.multifields}>
            <input type="text" name="" id="" placeholder="Zipcode" />
            <input type="text" name="" id="" placeholder="Country" />
          </div>
          <div className={Placeorderstyle.multifields}>
            <input type="number" name="" id="" placeholder="Ph-no" />
          </div>
        </div>
        <div className={Placeorderstyle.placeorderright}>
          <div className={Placeorderstyle.cardtotal}>
            <h2>Cart Totals</h2>
            <div className={Placeorderstyle.cardtotaldetails}>
              <p>Subtotal</p>
              <p>{gettotalcardamount()}</p>
            </div>
            <hr />
            <div className={Placeorderstyle.cardtotaldetails}>
              <p>Delivery Fee</p>
              <p>{2}</p>
            </div>
            <hr />
            <div className={Placeorderstyle.cardtotaldetails}>
              <b>Total</b>
              <b>{gettotalcardamount() + 2}</b>
            </div>
            <button>PROCEED TO PAYMENT</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Placeorder;
