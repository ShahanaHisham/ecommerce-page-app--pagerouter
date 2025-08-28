"use client";

import React, { createContext, useState, ReactNode, useEffect } from "react";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

interface CartContextType {
  cartItems: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (product: Product) => void;
  checkout: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCartItems(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product) => {
    setCartItems((prevItems) => [...prevItems, product]);
  };

  const removeFromCart = (product: Product) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== product.id));
  };

  const checkout = () => {
    if (cartItems.length === 0) {
      console.log("Cart is empty. Cannot proceed to checkout.");
      return;
    }
    console.log("Proceeding to checkout with items:", cartItems);
    setCartItems([]);
    console.log("Checkout complete. Cart has been cleared.");
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, checkout }}>
      {children}
    </CartContext.Provider>
  );
};
