
import React, { useContext } from "react";
import Image from "next/image";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, checkout } = useContext(CartContext)!;

  return (
    <div className="container mt-5 pt-5">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="row">
            {cartItems.map((item) => (
              <div key={item.id} className="col-md-4 mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={200}
                  height={200}
                  style={{ objectFit: "contain" }}
                />
                <h5>{item.title}</h5>
                <p>${item.price}</p>
                <button
                  className="btn btn-outline-danger"
                  onClick={() => removeFromCart(item)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={checkout}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}
