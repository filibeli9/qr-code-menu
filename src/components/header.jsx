"use client";
import { useState } from "react";
import styles from "@/scss/header.module.scss";
import Link from "next/link";
import { IoMenu } from "react-icons/io5";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logo = "Purple Blossom Coffee Shop";

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className={styles.header}>
      <div>{logo}</div>
      <nav>
        <button onClick={toggleMenu} className={styles.menuIcon}>
          <IoMenu size={24} />
        </button>

        {isMenuOpen && (
          <div className={styles.menuLinks}>
            <Link href="/menu">Menus</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/contact-us">Contact Us</Link>
            <Link href="/our-branches">Our Branches</Link>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Header;
