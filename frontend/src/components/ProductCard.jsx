import API from "../services/api";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { fetchCart } = useCart();

  const addToCart = async () => {
    try {
      await API.post("/cart", {
        productId: product._id,
        quantity: 1,
      });

      fetchCart();

      alert("Product Added Successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add product");
    }
  };

  return (
    <div className="card">
      <img
        src={
          product.image
            ? `http://localhost:5000/uploads/${product.image}`
            : "https://via.placeholder.com/250"
        }
        alt={product.name}
      />

      <div className="rating">
        ⭐⭐⭐⭐⭐
      </div>

      <div className="category">
        {product.category}
      </div>

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <div className="price">
        ₹ {product.price}
      </div>

      <div className="stock">
        {product.stock > 0 ? "✔ In Stock" : "❌ Out of Stock"}
      </div>

      <button
        className="btn"
        onClick={addToCart}
      >
        🛒 Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;