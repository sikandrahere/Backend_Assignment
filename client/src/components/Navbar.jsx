import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const baseStyle = {
    marginRight: '10px',
    textDecoration: 'none',
    color: 'black',
  };

  const activeStyle = {
    textDecoration: 'underline',
    fontWeight: 'bold',
    color: 'blue',
  };

  return (
    <nav style={{ marginBottom: '20px',  }}>
      <NavLink
        to="/"
        style={({ isActive }) => (isActive ? { ...baseStyle, ...activeStyle } : baseStyle)}
      >
        MongoDB Products
      </NavLink>
      |
      <NavLink
        to="/mysql"
        style={({ isActive }) => (isActive ? { ...baseStyle, ...activeStyle } : baseStyle)}
      >
        MySQL Products
      </NavLink>
    </nav>
  );
}