import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addItem, removeItem, clearCart } from "../utils/cartSlice";
import "./Cart.css";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items);

  const totalCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Your Cart</h1>
        {cartItems.length > 0 && (
          <button
            className="clear-cart-btn"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Add delicious dishes from a restaurant menu to see them here.</p>
          <Link to="/" className="browse-btn">
            See Restaurants Near You
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => {
              const qty = item.quantity || 1;
              return (
                <div className="cart-item-row" key={item.id}>
                  <div className="cart-item-info">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="cart-item-image"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400";
                      }}
                    />
                    <div className="cart-item-text">
                      <span className="veg-icon">
                        <span
                          className={
                            item.isVeg === 1 ? "veg-mark" : "nonveg-mark"
                          }
                        />
                      </span>
                      <h3>{item.name}</h3>
                      <p className="cart-item-unit-price">
                        ₹{(item.price / 100).toFixed(0)} each
                      </p>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <div className="cart-qty-control">
                      <button onClick={() => dispatch(removeItem(item))}>
                        -
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => dispatch(addItem(item))}>
                        +
                      </button>
                    </div>

                    <div className="cart-item-subtotal">
                      ₹{((item.price * qty) / 100).toFixed(0)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <div className="cart-summary-row">
              <span>Item Total ({totalCount} items)</span>
              <span>₹{(totalPrice / 100).toFixed(0)}</span>
            </div>
            <div className="cart-summary-total">
              <span>TO PAY</span>
              <span>₹{(totalPrice / 100).toFixed(0)}</span>
            </div>
            <button
              className="cart-checkout-btn"
              onClick={() => {
                alert("Order placed successfully!");
                dispatch(clearCart());
              }}
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
