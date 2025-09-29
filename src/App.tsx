import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MealList from './components/MealList';
import CartModal from './components/CartModal';
import CartSidebar from './components/CartSidebar';

interface Meal {
  id: number;
  name: string;
  description: string;
  price: number;
}

interface CartItem extends Meal {
  quantity: number;
}

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // 🍔 Menu aggiornato: solo 6 piatti, ultimi 3 sostituiti
  const meals: Meal[] = [
    { id: 1, name: 'Sushi', description: 'Pesce e verdure di prima qualità', price: 22.99 },
    { id: 2, name: 'Schnitzel', description: 'Una specialità tedesca!', price: 16.50 },
    { id: 3, name: 'Green Bowl', description: 'Sano... e verde...', price: 18.99 },
    { id: 4, name: 'Hamburger', description: 'Succulento con insalata e salsa segreta', price: 12.50 },
    { id: 5, name: 'Churros', description: 'Calde frittelle spagnole con cioccolato', price: 6.99 },
    { id: 6, name: 'Coca Cola', description: 'Bibita fresca e frizzante', price: 3.50 },
  ];

  const addToCart = (meal: Meal, quantity: number) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === meal.id);
      if (existing) {
        return prev.map(item =>
          item.id === meal.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...meal, quantity }];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const openModal = (meal: Meal) => {
    setSelectedMeal(meal);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMeal(null);
  };

  const handleOrder = (quantity: number) => {
    if (selectedMeal && quantity > 0) {
      addToCart(selectedMeal, quantity);
    }
    closeModal();
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="App">
      <Header 
        cartCount={totalItems} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      <HeroSection />
      <main>
        <MealList meals={meals} onAddToCart={openModal} />
      </main>

      {isModalOpen && selectedMeal && (
        <CartModal
          meal={selectedMeal}
          onClose={closeModal}
          onOrder={handleOrder}
        />
      )}

      {isCartOpen && (
        <CartSidebar
          cartItems={cartItems}
          totalItems={totalItems}
          totalPrice={totalPrice}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </div>
  );
}

export default App;