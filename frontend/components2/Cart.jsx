import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "./api";
import "./Apifetch.css";
import "./Cart.css";

const Cart = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const addToCart = async () => {
      try {
        const storedUser = localStorage.getItem("user");

        if (!storedUser || storedUser === "undefined") {
          alert("Please login first");
          navigate("/Loggin");
          return;
        }

        const user = JSON.parse(storedUser);

        console.log("Stored user:", user);
        console.log("User ID:", user.id);
        console.log("Product ID:", productId);

        const response = await fetch(
          `${API_URL}/api/cart/add`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId: user.id,
              productId: productId,
              quantity: 1,
            }),
          }
        );

        const data = await response.json();

        console.log("Cart response:", data);

        if (response.ok) {
          alert("Product added to cart");
         // navigate("/Apifetch");
         navigate("/CartDisplay");
        } else {
          alert(data.message || "Failed to add product");
        }
      } catch (error) {
        console.error("Add to cart error:", error);
        alert("Server error");
      }
    };

    if (productId) {
      addToCart();
    }
  }, [productId, navigate]);

  return (
    <div className="cart-status-page">
      <div className="cart-status-card">
        <div className="cart-spinner" aria-hidden="true" />
        <p>Adding product to cart...</p>
      </div>
    </div>
  );
};

export default Cart;