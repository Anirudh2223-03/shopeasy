import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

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

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="home">

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">

          <div className="sale">
            Premium Electronics Store
          </div>

          <h1>🛒 ShopEasy</h1>

          <p>
            Discover the Latest Electronics at Amazing Prices
          </p>

          <small>
            Apple • Samsung • Dell • Sony • OnePlus
          </small>

          <br />
          <br />

          <button>
            Shop Now
          </button>

        </div>
      </div>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="categories">

        <div
          className="category"
          onClick={() => setSelectedCategory("All")}
        >
          🏠 All Products
        </div>

        <div
          className="category"
          onClick={() => setSelectedCategory("Mobiles")}
        >
          📱 Mobiles
        </div>

        <div
          className="category"
          onClick={() => setSelectedCategory("Laptops")}
        >
          💻 Laptops
        </div>

        <div
          className="category"
          onClick={() => setSelectedCategory("Watches")}
        >
          ⌚ Watches
        </div>

        <div
          className="category"
          onClick={() => setSelectedCategory("Accessories")}
        >
          🎧 Accessories
        </div>

      </div>

      {/* Products */}
      <div className="product-grid">

        {filteredProducts.length === 0 ? (

          <h2>No Products Found</h2>

        ) : (

          filteredProducts.map((product) => (

            <ProductCard
              key={product._id}
              product={product}
            />

          ))

        )}

      </div>

      {/* Why Choose ShopEasy */}
      <div className="features">

        <div className="feature-card">
          <h2>🚚</h2>
          <h3>Free Delivery</h3>
          <p>Fast delivery on eligible products.</p>
        </div>

        <div className="feature-card">
          <h2>🔒</h2>
          <h3>Secure Payment</h3>
          <p>100% safe and secure payment gateway.</p>
        </div>

        <div className="feature-card">
          <h2>↩</h2>
          <h3>Easy Returns</h3>
          <p>Simple 7-day return policy.</p>
        </div>

        <div className="feature-card">
          <h2>🎧</h2>
          <h3>24×7 Support</h3>
          <p>We're always here to help you.</p>
        </div>

      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Home;