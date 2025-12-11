import { useState } from "react";
import Product from "./Product";
import Description from "./Description";
import Cart from "./Cart";
import Category from "./Category";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("ALL");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>👕 A–Z Dress & T-Shirt Store</h1>

      <Category setCategory={setCategory} />
      
      <Product onSelect={setSelectedProduct} category={category} />

      {selectedProduct && (
        <Description product={selectedProduct} addToCart={addToCart} />
      )}

      <Cart cart={cart} />
    </div>
  );
}
