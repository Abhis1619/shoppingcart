import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav style={{
      padding: "10px 20px",
      background: "#1f2937",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white"
    }}>
      
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/products" style={{ color: "white", textDecoration: "none" }}>
          Products
        </Link>

        <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
          Cart 🛒 ({cart.length})
        </Link>
      </div>

      <div>
        {user ? (
          <button
            onClick={logout}
            style={{
              background: "#ef4444",
              color: "white",
              padding: "5px 10px",
              borderRadius: "5px",
              border: "none",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        ) : (
          <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
