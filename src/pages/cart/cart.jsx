import React, { useContext } from "react";
import Cartstyle from "./cart.module.scss";
import { Storecontext } from "../../components/context/Storecontext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartitems, food_list, removecartitem, gettotalcardamount } =
    useContext(Storecontext);

  const navigate = useNavigate();
  return (
    <div className={Cartstyle.cart}>
      <div className={Cartstyle.cart_items}>
        <div className={Cartstyle.cart_items_title}>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartitems[item._id] > 0) {
            return (
              <div>
                <div className={Cartstyle.cart_items_item}>
                  <img src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{item._id}</p>
                  <p>${item.price * cartitems[item._id]}</p>
                  <button
                    className={Cartstyle.cross}
                    onClick={() => removecartitem(item._id)}
                  >
                    Delete
                  </button>
                </div>
                <hr></hr>
              </div>
            );
          }
        })}
      </div>
      <div className={Cartstyle.cardbottom}>
        <div className={Cartstyle.cardtotal}>
          <h2>Cart Totals</h2>
          <div className={Cartstyle.cardtotaldetails}>
            <p>Subtotal</p>
            <p>{gettotalcardamount()}</p>
          </div>
          <hr />
          <div className={Cartstyle.cardtotaldetails}>
            <p>Delivery Fee</p>
            <p>{2}</p>
          </div>
          <hr />
          <div className={Cartstyle.cardtotaldetails}>
            <b>Total</b>
            <b>{gettotalcardamount() + 2}</b>
          </div>
          <button onClick={() => navigate("Placeorder")}>
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div className={Cartstyle.cardpromocode}>
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className={Cartstyle.cartpromocodeinput}>
              <input
                type="text"
                name=""
                id=""
                placeholder="Enter the promo code"
              />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
