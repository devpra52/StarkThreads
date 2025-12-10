import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Categories', to: '/categories' },
  { label: 'Shoes', to: '/products?category=Shoes' },
  { label: 'T-Shirts', to: '/products?category=T-Shirts' },
  { label: 'Jeans', to: '/products?category=Jeans' },
  { label: 'Premium Socks', to: '/products?category=Premium Socks' },
  { label: 'Offers', to: '/offers' },
];

export const Navbar = () => {
  const { cart, wishlist } = useShop();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (search.trim()) {
      navigate(`/products?query=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__logo">
        <Link to="/">StarkThreads</Link>
      </div>
      <nav className="navbar__links">
        {navLinks.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            className={({ isActive }: { isActive: boolean }) => (isActive ? 'active' : '')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="navbar__actions">
        <form className="navbar__search" onSubmit={handleSubmit}>
          <input
            placeholder="Search black shoes, oversized tee..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <ThemeToggle />
        <Link to="/wishlist" className="navbar__icon">
          Wishlist ({wishlist.length})
        </Link>
        <Link to="/cart" className="navbar__icon">
          Cart ({cart.length})
        </Link>
        <Link to="/auth" className="navbar__icon">
          Login / Signup
        </Link>
      </div>
    </header>
  );
};

