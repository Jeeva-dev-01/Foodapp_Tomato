import { createContext, useEffect, useState } from "react";
import { food_list } from "./../assests/assets";

export const Storecontext = createContext();

const Contextprovider = (props) => {
  const [cartitems, setCartitems] = useState({});

  const addTocart = (itemId) => {
    if (!cartitems[itemId]) {
      setCartitems((preval) => ({ ...preval, [itemId]: 1 }));
    } else {
      setCartitems((preval) => ({ ...preval, [itemId]: preval[itemId] + 1 }));
    }
  };
  const removecartitem = (itemId) => {
    setCartitems((preval) => ({ ...preval, [itemId]: preval[itemId] - 1 }));
  };

  useEffect(() => {
    console.log(cartitems);
  }, [cartitems]);

  const gettotalcardamount = () => {
    let totalamount = 0;
    for (let item in cartitems) {
      if (cartitems[item] > 0) {
        let iteminfo = food_list.find((product) => product._id === item);
        totalamount += iteminfo.price * cartitems[item];
      }
    }
    return totalamount; // ✅ return after finishing the loop
  };

  const contextValue = {
    food_list,
    addTocart,
    removecartitem,
    cartitems,
    setCartitems,
    gettotalcardamount,
  };

  return (
    <Storecontext.Provider value={contextValue}>
      {props.children}
    </Storecontext.Provider>
  );
};
export default Contextprovider;
