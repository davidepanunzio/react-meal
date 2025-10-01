import React, { useState } from 'react';

interface Meal {
  id: number;
  name: string;
  description: string;
  price: number;
}

interface CartModalProps {
  meal: Meal;
  onClose: () => void;
  onOrder: (quantity: number) => void;
}

const CartModal: React.FC<CartModalProps> = ({ meal, onClose, onOrder }) => {
  const [quantity, setQuantity] = useState<number>(1);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => Math.max(1, prev - 1));

  const total = (meal.price * quantity).toFixed(2);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>{meal.name}</h2>
        <div className="modal-price">
          <span>€{meal.price.toFixed(2)}</span>
          <span className="quantity">x {quantity}</span>
          <div className="quantity-controls">
            <button onClick={handleDecrement}>-</button>
            <button onClick={handleIncrement}>+</button>
          </div>
        </div>
        <hr />
        <div className="total-row">
          <strong>Totale</strong>
          <span>€{total}</span>
        </div>
        <div className="modal-buttons">
          <button className="btn-close" onClick={onClose}>Chiudi</button>
          <button className="btn-order" onClick={() => onOrder(quantity)}>Aggiungi al carrello</button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;