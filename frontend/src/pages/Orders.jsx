import { useEffect, useState } from "react";
import API from "../services/api";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="orders-page">
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Found</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="order-card"
          >
            <div className="order-header">
              <h2>Order #{order._id.slice(-6)}</h2>

              <span className="status">
                {order.status}
              </span>
            </div>

            <p>
              <strong>Date :</strong>{" "}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>

            <p>
              <strong>Total :</strong> ₹{order.totalPrice}
            </p>

            <h3>Products</h3>

            {order.products.map((item) => (
              <div
                key={item._id}
                className="product-row"
              >
                <span>{item.product?.name}</span>

                <span>x {item.quantity}</span>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;