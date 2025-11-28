import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + Number(item.price), 0);
  };

  // ✅ Load Razorpay script dynamically
  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // ✅ Handle payment
  const handlePayment = async () => {
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!res) {
      alert("Razorpay SDK failed to load. Check your internet connection.");
      return;
    }

    try {
      const amount = getTotalPrice();
      const orderResponse = await axios.post("http://localhost:5000/api/payment/create-order", {
        amount,
      });

      const { order } = orderResponse.data;

      const options = {
        key: "rzp_test_RfH4bMi02tfufz", // Replace with your Razorpay key_id
        amount: order.amount,
        currency: "INR",
        name: "MyShop",
        description: "Purchase Payment",
        order_id: order.id,
        handler: async function (response) {
          // Send payment details to backend for verification
          const verifyRes = await axios.post("http://localhost:5000/api/payment/verify-payment", response);
          if (verifyRes.data.success) {
            alert("✅ Payment Successful!");
            localStorage.removeItem("cart");
            setCart([]);
          } else {
            alert("❌ Payment verification failed!");
          }
        },
        prefill: {
          name: "John Doe",
          email: "johndoe@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#00b894",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Payment error:", error);
    }
  };

  return (
    <div className="container mt-5">
      <h2>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-muted mt-3">Your cart is empty.</p>
      ) : (
        <>
          <div className="row mt-4">
            {cart.map((item) => (
              <div className="col-md-4 mb-4" key={item._id}>
                <div className="card shadow-sm border-success">
                  <img
                    src={item.image || "https://via.placeholder.com/300"}
                    alt={item.name}
                    className="card-img-top"
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5>{item.name}</h5>
                    <p className="text-muted">{item.category}</p>
                    <h6>₹{item.price}</h6>
                    <button
                      className="btn btn-danger w-100 d-flex align-items-center justify-content-center"
                      onClick={() => handleRemove(item._id)}
                    >
                      <FaTrash className="me-2" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <h4>Total: ₹{getTotalPrice()}</h4>
            <button className="btn btn-success" onClick={handlePayment}>
              Proceed to Payment 💳
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
