import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { pathname } = useLocation();
  const count = Object.keys(useCart().cart).length;
  const auth = pathname === '/login' || pathname === '/signup';

  return (
    <header className="header">
      <img src="/assets/restaurant_24px.svg" alt="" />
      <span>{auth ? "Foot's Restaurant" : "Food's Restaurant"}</span>
      {auth && (
        <nav>
          <Link to="/signup">sign</Link>
          <Link to="/login">Login</Link>
        </nav>
      )}
      {!auth && count > 0 && (
        <Link className="cart" to="/order-summary" aria-label="Cart">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff">
            <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM1 2v2h2l3.6 7.6L5.2 14c-.7 1.3.2 3 1.8 3h12v-2H7l1.1-2h7.5c.7 0 1.4-.4 1.7-1L21 5H5.2l-.9-2H1z" />
          </svg>
          <b>{count}</b>
        </Link>
      )}
    </header>
  );
}