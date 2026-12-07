import { useEffect, useState } from "react";
import menuData from "../data/menuData";
import { SWIGGY_MENU_API, SWIGGY_IMAGE_CDN } from "./constants";

const useRestaurantMenu = (resId) => {
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchRestaurantMenu = async () => {
      try {
        setLoading(true);
        setError("");

        // Swiggy Live Mobile Menu API (mapi returns complete menu and category accordions)
        const response = await fetch(
          `${SWIGGY_MENU_API}${resId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch restaurant details from Swiggy API.");
        }

        const json = await response.json();
        const cards = json?.data?.cards || [];

        // 1. Restaurant details from API
        const infoCard = cards.find((c) => c?.card?.card?.info);
        const resInfo = infoCard?.card?.card?.info;

        // 2. Menu categories (Recommended, Starters, Beverages, Main Course etc.)
        const groupedCard =
          cards.find((c) => c.groupedCard || c.card?.card?.groupedCard)?.groupedCard ||
          cards.find((c) => c.card?.card?.groupedCard)?.card?.card?.groupedCard;

        const regularCards = groupedCard?.cardGroupMap?.REGULAR?.cards || [];

        const mapItem = (itemCard) => {
          const info = itemCard?.card?.info;
          if (!info) return null;
          return {
            id: String(info.id),
            name: info.name || "Special Dish",
            price: info.price || info.defaultPrice || info.finalPrice || 0,
            isVeg:
              info.isVeg === 1 || info.itemAttribute?.vegClassifier === "VEG"
                ? 1
                : 0,
            description: info.description || "",
            imageUrl: info.imageId
              ? `${SWIGGY_IMAGE_CDN}${info.imageId}`
              : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
          };
        };

        const extractedCategories = [];
        const seenNames = new Set();

        regularCards.forEach((rc) => {
          const card = rc?.card?.card;
          if (!card) return;

          // Regular ItemCategory (e.g. Recommended, Starters, Beverages etc.)
          if (card.itemCards && card.itemCards.length > 0) {
            const items = card.itemCards.map(mapItem).filter(Boolean);
            if (items.length > 0) {
              let categoryName = card.title || "Special Items";
              if (seenNames.has(categoryName)) {
                categoryName = `${categoryName} (${extractedCategories.length + 1})`;
              }
              seenNames.add(categoryName);
              extractedCategories.push({ categoryName, items });
            }
          }
          // Nested ItemCategory (sub-categories like Beverages & Desserts -> Beverages, Desserts)
          else if (card.categories && card.categories.length > 0) {
            card.categories.forEach((subCat) => {
              if (subCat.itemCards && subCat.itemCards.length > 0) {
                const items = subCat.itemCards.map(mapItem).filter(Boolean);
                if (items.length > 0) {
                  let categoryName = subCat.title || card.title || "Special Items";
                  if (seenNames.has(categoryName)) {
                    categoryName = card.title
                      ? `${card.title} - ${categoryName}`
                      : `${categoryName} (${extractedCategories.length + 1})`;
                  }
                  seenNames.add(categoryName);
                  extractedCategories.push({ categoryName, items });
                }
              }
            });
          }
        });

        if (resInfo) {
          setRestaurant(resInfo);
        }

        if (extractedCategories.length > 0) {
          setMenuItems(extractedCategories);
        } else {
          // Fallback to local menu data if API returned empty categories
          const fallback = menuData[resId] || menuData["84070"] || menuData.default;
          setMenuItems(fallback);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Restaurant fetch error:", err);
          // Graceful fallback so UI doesn't crash
          const fallback = menuData[resId] || menuData["84070"] || menuData.default;
          setMenuItems(fallback);
          if (!restaurant) {
            setError(err.message || "Unable to load restaurant details.");
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchRestaurantMenu();

    return () => {
      controller.abort();
    };
  }, [resId]);

  return {
    restaurant,
    menuItems,
    loading,
    error,
  };
};

export default useRestaurantMenu;
