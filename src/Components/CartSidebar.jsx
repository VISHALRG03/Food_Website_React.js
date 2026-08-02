import React, { useState } from "react";
import "./CartSidebar.css";
import { QRCodeSVG } from "qrcode.react";

const CartSidebar = ({ show, setShow, cart, setCart }) => {
  let [showQr, setShowQr] = useState(false);

  let addQty = (index) => {
    let newCart = [...cart];
    newCart[index].qty++;
    setCart(newCart);
  };

  let removeQty = (index) => {
    let newCart = [...cart];
    newCart[index].qty--;

    if (newCart[index].qty === 0) {
      newCart.splice(index, 1);
    }

    setCart(newCart);
  };

  let total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="sidebar">
      <button onClick={() => setShow(!show)} className="closebtn">
        ❌
      </button>
      <h2>Your cart</h2>

      {cart.map((item, index) => {
        return (
          <div className="cartItem">
            <img src={item.img} alt="" />

            <div className="cartInfo">
              <p>{item.name}</p>
              <p>&#8377; {item.price}</p>
            </div>

            <div className="qtyButton">
              <button
                onClick={() => {
                  removeQty(index);
                }}
              >
                {" "}
                -{" "}
              </button>
              <button> {item.qty} </button>
              <button
                onClick={() => {
                  addQty(index);
                }}
              >
                {" "}
                +{" "}
              </button>
            </div>
          </div>
        );
      })}

      <h1 className="toal">Total : &#8377; {total}</h1>
      <button className="orderBtn" onClick={() => setShowQr(true)}>
        Place Order
      </button>

      {showQr && (
        <div
          className="qrbox"
          style={{ marginTop: "50px", marginLeft: "40px" }}
        >
          <h2 style={{ padding: "10px 30px" }}>Scan and Pay</h2>

          <QRCodeSVG value={"sbi@com"} size={200} style={{ margin: "10px" }} />

          <h3 style={{ padding: "10px 20px" }}>Total Amount : ₹ {total}</h3>
        </div>
      )}
    </div>
  );
};

export default CartSidebar;
