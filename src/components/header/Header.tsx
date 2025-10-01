import React, { useState } from "react";
import { useUser } from "../../contexts/UserContext";
import { useTheme } from "../../contexts/ThemeContext";
import { NavLink } from "react-router-dom";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick }) => {
  const { user, login, logout } = useUser();
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState("");

  return (
    <header className="header">
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <h1>React Meal</h1>
        <nav className="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/merch"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Merch
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Profile
          </NavLink>
        </nav>
        <div
          className="user-auth"
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          <button
            className="theme-toggle"
            style={{
              marginRight: "0.5rem",
              padding: "0.25rem 0.75rem",
              borderRadius: "4px",
              border: "none",
              background: theme === "dark" ? "#222" : "#eee",
              color: theme === "dark" ? "#fff" : "#333",
              cursor: "pointer",
            }}
            onClick={toggleTheme}
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
          {user && user.loggedIn ? (
            <>
              <span
                className="user-greeting"
                style={{ fontWeight: "bold", color: "#fff" }}
              >
                Ciao, {user.name}!
              </span>
              <button
                className="btn btn-logout"
                style={{
                  padding: "0.25rem 0.75rem",
                  borderRadius: "4px",
                  background: "#eee",
                  color: "#333",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <input
                className="input input-name"
                type="text"
                placeholder="Nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: "0.25rem",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
              />
              <button
                className="btn btn-login"
                style={{
                  padding: "0.25rem 0.75rem",
                  borderRadius: "4px",
                  background: "#ff5722",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() => {
                  if (name.trim()) {
                    login(name.trim());
                    setName("");
                  }
                }}
              >
                Accedi
              </button>
            </>
          )}
          <button className="cart-button" onClick={onCartClick}>
            🛒 Il tuo carrello
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
