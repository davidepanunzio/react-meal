import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      gap: '1rem',
      padding: '0.75rem 1rem',
      background: '#2c2c2c',
      borderBottom: '1px solid #444',
      position: 'sticky',
      top: 0,
      zIndex: 500,
    }}>
      <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
        Home
      </NavLink>
      <NavLink to="/merch" className={({ isActive }) => isActive ? 'active' : ''}>
        Merch
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
        Profile
      </NavLink>
    </nav>
  );
}

export default Navbar;

