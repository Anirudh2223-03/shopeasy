import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { count, fetchCart } = useCart();
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    logout();
    fetchCart(); // Reset cart count immediately
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">🛒 ShopEasy</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart">
          Cart ({count})
        </Link>

        {user && <Link to="/orders">My Orders</Link>}

        {isAdmin && <Link to="/admin">Admin</Link>}

        {user ? (
          <>
            <span className="welcome-text">
              Welcome, {user.name}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;