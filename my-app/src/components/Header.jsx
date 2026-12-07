import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const [login, setLogin] = useState("login");

  const cartItems = useSelector((store) => store.cart.items);
  const totalCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <>
      <div className="header">
        <div className="logo-container">
          <Link to="/" className="brand-link">
            <img className="logo" src={LOGO_URL} alt="Namaste Food logo" />
            <span className="brand-name">
              Namaste <span>Food</span>
            </span>
          </Link>
        </div>

        <div className="nav-items">
          <ul>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='about'>About</Link></li>
            <li><Link to='contact'>Contact Us</Link></li>
            <li>
              <Link to="/cart" className="cart-nav-link">
                <span className="cart-icon-wrap">
                  <svg
                    className="cart-nav-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  {totalCount > 0 && (
                    <span className="cart-nav-badge">{totalCount}</span>
                  )}
                </span>
                <span>Cart</span>
              </Link>
            </li>
            <button
              className="login-btn"
              onClick={() => {
                login === "login" ? setLogin("logout") : setLogin("login");
              }}
            >
              {login}
            </button>
          </ul>
        </div>
      </div>
    </>
  );
};
export default Header;
