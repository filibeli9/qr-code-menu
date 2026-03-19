"use client";
import { useState } from "react";
import styles from "@/scss/cart.module.scss";

const Cart = ({ cartItems, onClearCart, onCheckout }) => {
  const calculateTotal = () => {
    return cartItems
      .reduce((total, item) => total + item.portion.price, 0)
      .toFixed(2);
  };

  return (
    <div className={styles.cartContainer}>
      <h1 className={styles.title}>Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p className={styles.emptyMessage}>Your cart is empty.</p>
      ) : (
        <div className={styles.cartContent}>
          <ul className={styles.cartItemList}>
            {cartItems.map((item, index) => (
              <li key={index} className={styles.cartItem}>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemPrice}>
                  £{item.portion.price.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <div className={styles.cartFooter}>
            <div className={styles.total}>
              <span>Total:</span>
              <span>£{calculateTotal()}</span>
            </div>
            <button className={styles.checkoutButton} onClick={onCheckout}>
              Checkout
            </button>
            <button className={styles.clearCartButton} onClick={onClearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
