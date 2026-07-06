import { useEffect, useState } from "react";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState([]);

  const { fetchCart: refreshNavbarCart } = useCart();

  useEffect(() => {
    fetchCart();
  }, []);

  // Fetch Cart
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);

      refreshNavbarCart();
    } catch (error) {
      console.log(error);
    }
  };

  // Update Quantity
  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;

    try {
      await API.put(`/cart/${id}`, {
        quantity,
      });

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  // Remove Item
  const removeItem = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this item?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/cart/${id}`);

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  // Place Order
  const placeOrder = async () => {
    try {
      await API.post("/orders");

      alert("🎉 Order Placed Successfully!");

      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || "Order Failed");
    }
  };

  // Total Price
  const totalPrice = cart.reduce((total, item) => {
    if (!item.product) return total;

    return total + item.product.price * item.quantity;
  }, 0);

  return (
    <div className="cart-page">
      <h1 className="cart-title">🛒 Shopping Cart</h1>

      <div className="cart-container">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your Cart is Empty</h2>
            <p>Add some products to start shopping.</p>
          </div>
        ) : (
          <>
            {cart.map((item) => {
              if (!item.product) return null;

              return (
                <div
                  className="cart-item"
                  key={item._id}
                >
                  <img
                    className="cart-image"
                    src={
                      item.product.image
                        ? `http://localhost:5000/uploads/${item.product.image}`
                        : "https://via.placeholder.com/150"
                    }
                    alt={item.product.name}
                  />

                  <div className="cart-details">
                    <h2>{item.product.name}</h2>

                    <p className="cart-price">
                      ₹ {item.product.price}
                    </p>

                    <div className="quantity-box">
                      <button
                        className="qty-btn"
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.quantity - 1
                          )
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        className="qty-btn"
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeItem(item._id)
                      }
                    >
                      🗑 Remove
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <p className="total-price">
                Total : ₹ {totalPrice}
              </p>

              <button
                className="checkout-btn"
                onClick={placeOrder}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;