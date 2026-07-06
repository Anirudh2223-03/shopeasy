import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Admin.css";

function Admin() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);

      alert("Product Deleted Successfully");

      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  const totalProducts = products.length;

  const totalCategories = new Set(
    products.map((p) => p.category)
  ).size;

  const totalStock = products.reduce(
    (sum, p) => sum + Number(p.stock),
    0
  );

  return (
    <div className="admin-page">
      <h1 className="admin-title">
        👨‍💼 Admin Dashboard
      </h1>

      {/* Dashboard Cards */}

      <div className="stats-container">

        <div className="stat-card">
          <h2>📦</h2>
          <h3>Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="stat-card">
          <h2>📂</h2>
          <h3>Categories</h3>
          <p>{totalCategories}</p>
        </div>

        <div className="stat-card">
          <h2>📊</h2>
          <h3>Total Stock</h3>
          <p>{totalStock}</p>
        </div>

      </div>

      {/* Buttons */}

      <div className="admin-buttons">

        <Link to="/add-product">
          <button className="admin-btn">
            ➕ Add Product
          </button>
        </Link>

        <Link to="/admin/orders">
          <button className="admin-btn">
            📋 View Orders
          </button>
        </Link>

      </div>

      <h2 className="products-title">
        All Products
      </h2>

      {products.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No Products Found.
        </p>
      ) : (
        products.map((product) => (
          <div
            key={product._id}
            className="admin-product"
          >
            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <p>
              <strong>Price:</strong> ₹{product.price}
            </p>

            <p>
              <strong>Category:</strong> {product.category}
            </p>

            <p>
              <strong>Stock:</strong> {product.stock}
            </p>

            <div className="action-buttons">

              <Link to={`/edit-product/${product._id}`}>
                <button className="edit-btn">
                  ✏️ Edit
                </button>
              </Link>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteProduct(product._id)
                }
              >
                🗑 Delete
              </button>

            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;