import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'
import { sampleProducts } from './components/ProductList'

const App = () => {
  // TODO: Implement state for dark mode toggle
  const [isDarkMode, setIsDarkMode] = useState(false);

  // TODO: Implement state for cart management
  const [cart, setCart] = useState([]);

  // TODO: Implement state for category filtering
  const [selectedCategory, setSelectedCategory] = useState("All");

  function addToCart(product) {
    setCart([...cart, product]);
  }

  // Filter items based on selected category
  const filteredProducts = selectedCategory === "All" 
    ? sampleProducts 
    : sampleProducts.filter(p => p.category === selectedCategory);

  return (
    <div className={isDarkMode ? "App dark" : "App light"}>
      <DarkModeToggle isDarkMode={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />
      
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      {/* TODO: Render DarkModeToggle and implement dark mode functionality */}

      {/* TODO: Implement category filter dropdown */}
      <label>Filter by Category: </label>
      <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList products={filteredProducts} onAddToCart={addToCart} />

      {/* TODO: Implement and render Cart component */}
      <Cart cartItems={cart} />
    </div>
  )
}

export default App
