import { NavLink } from "react-router-dom";

function TopHeader() {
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
      </div>
    </header>
  );
}

export default TopHeader;
