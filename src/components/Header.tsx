import React from 'react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="container">
        <h1>React Meal</h1>
        <button className="cart-button" onClick={onCartClick}>
          🛒 Il tuo carrello
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
};

export default Header;