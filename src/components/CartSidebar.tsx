import React from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartSidebarProps {
  cartItems: CartItem[];
  totalItems: number;
  totalPrice: number;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({
  cartItems,
  totalItems,
  totalPrice,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
}) => {
  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Il tuo carrello</h2>
          <button className="close-cart" onClick={onClose}>×</button>
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Il carrello è vuoto.</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div>
                    <strong>{item.name}</strong>
                    <div className="item-price">€{item.price.toFixed(2)}</div>
                  </div>
                  <div className="item-controls">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                    <button 
                      className="remove-btn" 
                      onClick={() => onRemoveItem(item.id)}
                    >
                      🗑️
                    </button>
                  </div>
                  <div className="item-total">
                    €{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Totale ({totalItems} {totalItems === 1 ? 'articolo' : 'articoli'}):</span>
                <strong>€{totalPrice.toFixed(2)}</strong>
              </div>
              <button className="checkout-btn">Procedi al pagamento</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;