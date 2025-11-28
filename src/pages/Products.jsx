import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products/getproduct");

      // Extra dummy products
      const extraProducts = [
        {
          _id: "101",
          name: "Wireless Headphones",
          category: "Electronics",
          price: 1999,
          description: "High-quality sound with noise cancellation.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "102",
          name: "Smart LED Bulb",
          category: "Home",
          price: 499,
          description: "WiFi-enabled color-changing smart bulb.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "103",
          name: "Running Shoes",
          category: "Fashion",
          price: 1499,
          description: "Comfortable and durable running shoes.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "104",
          name: "Mechanical Keyboard",
          category: "Computers",
          price: 2599,
          description: "RGB mechanical keyboard for gaming.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "105",
          name: "Bluetooth Speaker",
          category: "Electronics",
          price: 899,
          description: "Portable speaker with deep bass.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "106",
          name: "Fitness Band",
          category: "Fitness",
          price: 1299,
          description: "Track steps, heart rate and sleep.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "107",
          name: "Casual T-Shirt",
          category: "Fashion",
          price: 399,
          description: "Soft cotton T-shirt for men.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "108",
          name: "Laptop Stand",
          category: "Accessories",
          price: 699,
          description: "Ergonomic aluminum laptop stand.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "109",
          name: "Office Chair",
          category: "Furniture",
          price: 4999,
          description: "Comfortable office chair with lumbar support.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "110",
          name: "Wired Earphones",
          category: "Electronics",
          price: 299,
          description: "High-quality wired earphones.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "111",
          name: "Smartwatch",
          category: "Wearables",
          price: 2299,
          description: "Fitness tracking smartwatch.",
          image: "https://via.placeholder.com/300",
        },
        {
          _id: "112",
          name: "Gaming Mouse",
          category: "Computers",
          price: 799,
          description: "Precision gaming mouse with DPI control.",
          image: "https://via.placeholder.com/300",
        },
      ];

      // Combine API products + extra dummy products
      setProducts([...res.data, ...extraProducts]);

    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();

    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Handle add to cart
  const handleAddToCart = (product) => {
    const updatedCart = [...cart];
    const existing = updatedCart.find((item) => item._id === product._id);

    if (!existing) {
      updatedCart.push(product);
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      alert(`✅ ${product.name} added to cart!`);
    } else {
      alert(`🛒 ${product.name} is already in your cart!`);
    }
  };

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🛍️ Our Products</h2>
        <div
          className="position-relative"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/cart")}
        >
          <FaShoppingCart size={28} />
          {cart.length > 0 && (
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: "0.8rem" }}
            >
              {cart.length}
            </span>
          )}
        </div>
      </div>

      {/* Product Cards */}
      <div className="row">
        {products.length > 0 ? (
          products.map((product) => (
            <div className="col-md-4 mb-4" key={product._id}>
              <div className="card shadow-sm">
                <img
                  src={product.image || "https://via.placeholder.com/300"}
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>{product.name}</h5>
                  <p className="text-muted">{product.category}</p>
                  <p>{product.description}</p>
                  <h6>₹{product.price}</h6>
                  <button
                    className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center"
                    onClick={() => handleAddToCart(product)}
                  >
                    <FaShoppingCart className="me-2" /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No products available.</p>
        )}
      </div>
    </div>
  );
}

export default Products;
