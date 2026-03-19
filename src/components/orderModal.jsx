"use client";
import { useEffect, useState } from "react";
import styles from "@/scss/modal.module.scss";
import Image from "next/image";

const OrderModal = ({ isOpen, onClose, item, handleAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedPortion, setSelectedPortion] = useState(item.portions[0]);

  const onAddToCart = () => {
    const cartItem = { ...item, portion: selectedPortion, quantity };
    handleAddToCart(cartItem);
    onClose();
  };

  const handleIncrease = () => {
    setQuantity((prev) => (prev === 2 ? prev : prev + 0.5));
  };

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 0.5 ? prev - 0.5 : 0.5));
  };

  useEffect(() => {
    if (quantity <= 2) {
      const portion = item.portions.find(
        (portion) => portion.size === quantity
      );
      setSelectedPortion(portion.price);
    }
  }, [quantity]);

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <Image src={item.image} width={250} height={300} />
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <div>
          <h3>Select Portion:</h3>
          <div>
            <div>{selectedPortion}</div>
            <div>
              <button onClick={handleDecrease} disabled={quantity === 0.5}>
                -
              </button>
              <p>{quantity}</p>
              <button onClick={handleIncrease} disabled={quantity === 2}>
                +
              </button>
            </div>
          </div>
        </div>
        <div className={styles.btnCon}>
          <button onClick={onAddToCart}>Add to Cart</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
