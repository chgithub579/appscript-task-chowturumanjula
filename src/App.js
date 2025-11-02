import React, { useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const handleToggleCart = () => {
    setShowCart(!showCart);
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        category={category}
        setCategory={setCategory}
        cartCount={cartItems.length}
        onCartClick={handleToggleCart}
      />
      <ProductGrid
        searchTerm={searchTerm}
        category={category}
        onAddToCart={handleAddToCart}
      />
      {showCart && (
        <div className="cart-popup">
          <h3>Your Cart</h3>
          {cartItems.length === 0 ? (
            <p>No items added yet.</p>
          ) : (
            <ul>
              {cartItems.map((item) => (
                <li key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <span>{item.name}</span>
                  <button onClick={() => handleRemoveFromCart(item.id)}>❌</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <Footer />
    </div>
  );
}

export default App;
