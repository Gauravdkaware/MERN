import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeProvider";
import { toast } from "react-toastify";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const { theme, toggleTheme } = useContext(ThemeContext);

  const { state } = useContext(CartContext);
  const cartCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow fixed-top">
      {/* Left side: Company logo and name */}
      <div className="navbar-brand d-flex align-items-center gap-2">
        <img
          src="/logo.png"
          alt="Company Logo"
          width="40"
          height="40"
          className="rounded-circle"
        />
        <span className="fw-bold">My Company</span>
      </div>

      {/* Right side: Username and logout */}
      <div className="ms-auto d-flex align-items-center gap-3">
        <span className="text-white">
          Welcome, <strong>{user?.name}</strong>
        </span>

        <button
          className="btn btn-outline-primary position-relative"
          onClick={() => navigate("/cart")}
        >
          <FaShoppingCart size={20} />

          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {cartCount}
          </span>
        </button>
        <button
          className={`theme-toggle theme-${theme}`}
          onClick={toggleTheme}
          title="Toggle theme"
        >
          <span>{theme === "light" ? "☀️" : "🌙"}</span>
          <span>{theme === "light" ? "Light" : "Dark"}</span>
        </button>
        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
