"use client";
import { useEffect, useRef, useState } from "react";
import menuData from "./menu-items.json";
import styles from "@/scss/menuList.module.scss";
import Image from "next/image";
import OrderModal from "./orderModal";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

const MenuList = ({ handleAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const itemsRef = useRef(null);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleOrderNowClick = (item) => {
    setLoading(item.name);
    setSelectedItem(item);
    setTimeout(() => {
      setLoading(null);
      setIsModalOpen(true);
    }, 1500);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const filteredCategories =
    selectedCategory === "All"
      ? menuData.categories
      : menuData.categories.filter(
          (category) => category.name === selectedCategory
        );

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - itemsRef.current.offsetLeft);
    setScrollLeft(itemsRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - itemsRef.current.offsetLeft;
    const walk = x - startX;
    itemsRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollLeftBy = (distance) => {
    itemsRef.current.scrollBy({
      left: distance,
      behavior: "smooth",
    });
  };
  const updateArrowsVisibility = () => {
    if (!itemsRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = itemsRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1);
  };

  const scrollByItemWidth = (direction) => {
    const itemWidth =
      itemsRef.current?.querySelector("button")?.offsetWidth || 100;
    const distance = direction === "left" ? -itemWidth : itemWidth;
    scrollLeftBy(distance);
  };

  useEffect(() => {
    const element = itemsRef.current;
    if (element) {
      element.addEventListener("scroll", updateArrowsVisibility);
      updateArrowsVisibility();
    }
    return () => {
      if (element) {
        element.removeEventListener("scroll", updateArrowsVisibility);
      }
    };
  }, []);

  return (
    <div className={styles.menuContainer}>
      <div className={styles.menuButtonsContainer}>
        {showLeftArrow && (
          <button
            className={styles.leftArrow}
            onClick={() => scrollByItemWidth("left")}
          >
            <FaAngleLeft />
          </button>
        )}
        <div
          className={styles.menuButtons}
          ref={itemsRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          <button
            onClick={() => handleCategoryChange("All")}
            className={selectedCategory === "All" ? styles.active : ""}
          >
            All
          </button>
          {menuData.categories.map((category) => (
            <button
              key={category.name}
              onClick={() => handleCategoryChange(category.name)}
              className={
                selectedCategory === category.name ? styles.active : ""
              }
            >
              {category.name}
            </button>
          ))}
        </div>
        {showRightArrow && (
          <button
            className={styles.rightArrow}
            onClick={() => scrollByItemWidth("right")}
          >
            <FaAngleRight />
          </button>
        )}
      </div>
      <div>
        {filteredCategories.map((category) => (
          <div key={category.name}>
            <h2 className={styles.categoryName}>{category.name}</h2>
            <div className={styles.cardContainer}>
              {category.items.map((item) => (
                <div key={item.name} className={styles.menuItemCard}>
                  <Image src={item.image} width={250} height={300} />
                  <div className={styles.desc}>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <p className={styles.price}>
                      £{item.portions[1].price.toFixed(2)}
                    </p>
                  </div>
                  <div className={styles.buttonContainer}>
                    <button
                      onClick={() => handleOrderNowClick(item)}
                      disabled={loading === item.name}
                      className={styles.orderButton}
                    >
                      {loading === item.name ? (
                        <div className={styles.spinner}></div>
                      ) : (
                        "Order Now"
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {selectedItem && (
        <OrderModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          item={selectedItem}
          handleAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
};

export default MenuList;
