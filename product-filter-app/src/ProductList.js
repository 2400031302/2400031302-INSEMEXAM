import React, { useState } from "react";

const products = [
  { id: 1, name: "Pen", price: 1.5, category: "Stationery" },
  { id: 2, name: "Notebook", price: 3, category: "Stationery" },
  { id: 3, name: "Backpack", price: 30, category: "Bags" },
  { id: 4, name: "Smartphone", price: 200, category: "Electronics" },
  { id: 5, name: "Headphones", price: 50, category: "Electronics" },
];

const categories = ["All", "Stationery", "Bags", "Electronics"];

function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <h2>Product List</h2>

      <div>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              marginRight: "10px",
              backgroundColor:
                selectedCategory === category ? "lightblue" : "white",
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price} ({product.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
