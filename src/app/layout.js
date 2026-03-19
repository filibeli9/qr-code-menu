"use client";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CartModal from "@/components/cartModal";
import React, { useState } from "react";
import { Poppins } from "next/font/google";
import "../scss/index.scss";
import Cart from "@/components/cart";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  return (
    <html lang="en">
      <body className={poppins.className}>
        <Header />
        <main>{React.cloneElement(children, { handleAddToCart })}</main>
        <Footer cart={cart} onCartClick={handleCartClick} />
        <CartModal isOpen={isCartOpen} onClose={handleCloseCart}>
          <Cart
            cartItems={cart}
            onClearCart={handleClearCart}
            onCheckout={() => {}}
          />
        </CartModal>
      </body>
    </html>
  );
}
