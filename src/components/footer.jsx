// components/Footer.js
"use client";
import { useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { IoMenu } from "react-icons/io5";
import styles from "@/scss/footer.module.scss";
import CartModal from "./CartModal";
import Cart from "./Cart";

const Footer = ({ cart, onCartClick }) => {
  const [total, setTotal] = useState(0);

  const handleCartClick = () => {
    onCartClick(true);
  };

  return (
    <div className={styles.footer}>
      <div className={styles.menCard}>
        <IoMenu className={styles.menuBar} />
        <FiShoppingCart onClick={handleCartClick} />
        {total}
      </div>
      <button className={styles.checkoutBtn}>
        Checkout <FaChevronRight />
      </button>
    </div>
  );
};

export default Footer;
