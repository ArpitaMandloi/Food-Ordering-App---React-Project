import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurents";
import "./RestaurentMenu.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../utils/cartSlice";

const RestaurantMenu = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { resId } = useParams();

  const { restaurant, menuItems, loading, error } = useRestaurantMenu(resId);

  const cart = useSelector((store) => store.cart.items);

  const [openCategory, setOpenCategory] = useState("Recommended");
  const [searchText, setSearchText] = useState("");

  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  useEffect(() => {
    if (menuItems && menuItems.length > 0) {
      const recCategory = menuItems.find(
        (cat) => cat.categoryName.toLowerCase() === "recommended",
      );
      if (recCategory) {
        setOpenCategory(recCategory.categoryName);
      } else {
        setOpenCategory(menuItems[0].categoryName);
      }
    }
  }, [menuItems]);

  const toggleCategory = (categoryName) => {
    setOpenCategory(openCategory === categoryName ? "" : categoryName);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (loading) {
    return <h2 className="menu-loading">Loading menu...</h2>;
  }

  if (error) {
    return <h2 className="error-message">{error}</h2>;
  }

  if (!restaurant) {
    return <h2>Restaurant not found.</h2>;
  }

  const restaurantImage = restaurant.cloudinaryImageId
    ? `https://media-assets.swiggy.com/swiggy/image/upload/${restaurant.cloudinaryImageId}`
    : "";

  const filteredCategories = menuItems
    .map((category) => ({
      ...category,
      items: category.items.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase()),
      ),
    }))
    .filter((category) => category.items.length > 0);

  return (
    <div className="restaurant-menu-page">
      {/* Restaurant Information */}

      <div className="restaurant-header">
        {restaurantImage && (
          <img
            className="restaurant-banner"
            src={restaurantImage}
            alt={restaurant.name}
          />
        )}

        <div className="restaurant-details">
          <h1>{restaurant.name}</h1>

          <p className="restaurant-rating">
            <span className="restaurant-rating-pill">
              {restaurant.avgRating || "New"} ★
            </span>
            <span>{restaurant.totalRatingsString || "Ratings"}</span>
          </p>

          <p>{restaurant.cuisines?.join(", ")}</p>

          <p>
            📍 {restaurant.areaName} • {restaurant.costForTwoMessage}
          </p>
        </div>
      </div>

      {/* Offers */}

      <div className="offers-section">
        <h2>Best Offers For You</h2>

        <div className="offer-cards">
          <div className="offer-card">
            <h3>🏷️ FLAT 20% OFF</h3>
            <p>On your first order</p>
          </div>

          <div className="offer-card">
            <h3>💳 BANK OFFER</h3>
            <p>Extra savings on payments</p>
          </div>

          <div className="offer-card">
            <h3>🎉 SPECIAL OFFER</h3>
            <p>Enjoy delicious food</p>
          </div>
        </div>
      </div>

      {/* Menu Section */}

      <div className="food-menu-section">
        <h2 className="menu-title">MENU</h2>

        <input
          type="text"
          className="menu-search"
          placeholder="Search for dishes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <div className="menu-layout">
          {/* Category Navigation */}

          <aside className="menu-sidebar">
            <h3>Categories</h3>

            {menuItems.map((category) => (
              <button
                key={category.categoryName}
                className={
                  openCategory === category.categoryName
                    ? "active-category"
                    : ""
                }
                onClick={() => {
                  setOpenCategory(category.categoryName);

                  document
                    .getElementById(category.categoryName)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {category.categoryName}
              </button>
            ))}
          </aside>

          {/* Food Categories */}

          <div className="menu-content">
            {filteredCategories.map((category) => (
              <div
                className="menu-category"
                id={category.categoryName}
                key={category.categoryName}
              >
                <div
                  className="category-heading"
                  onClick={() => toggleCategory(category.categoryName)}
                >
                  <h2>
                    {category.categoryName} ({category.items.length})
                  </h2>

                  <span>
                    {openCategory === category.categoryName ? "⌃" : "⌄"}
                  </span>
                </div>

                {openCategory === category.categoryName && (
                  <div className="category-items">
                    {category.items.map((item) => (
                      <div className="food-item" key={item.id}>
                        <div className="food-details">
                          <span className="veg-icon">
                            <span
                              className={
                                item.isVeg === 1 ? "veg-mark" : "nonveg-mark"
                              }
                            />
                          </span>

                          <h3>{item.name}</h3>

                          <p className="food-item-price">
                            ₹{(item.price / 100).toFixed(0)}
                          </p>

                          <p className="food-description">{item.description}</p>
                        </div>

                        <div className="food-image-container">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="food-image"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src =
                                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400";
                            }}
                          />

                          {(() => {
                            const cartItem = cart.find(
                              (cartItem) => cartItem.id === item.id,
                            );

                            return cartItem ? (
                              <div className="quantity-control">
                                <button
                                  onClick={() => dispatch(removeItem(item))}
                                >
                                  -
                                </button>

                                <span>{cartItem.quantity}</span>

                                <button onClick={() => handleAddItem(item)}>
                                  +
                                </button>
                              </div>
                            ) : (
                              <button
                                className="add-button"
                                onClick={() => handleAddItem(item)}
                              >
                                Add +
                              </button>
                            );
                          })()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <p className="no-results">No dishes found. Try another search.</p>
            )}
          </div>
        </div>
      </div>

      {/* Cart Bar */}

      {cartCount > 0 && (
        <div className="cart-bar">
          <div>
            <strong>{cartCount} Items</strong>
            <p>₹{(cartTotal / 100).toFixed(0)}</p>
          </div>

          <button onClick={() => navigate("/cart")}>
            View Cart →
          </button>
        </div>
      )}
    </div>
  );
};

export default RestaurantMenu;
