
import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnlineStatus";
import { SWIGGY_LIST_API } from "../utils/constants";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchRestaurants, setSearchRestaurants] = useState("");
  const [loading, setLoading] = useState(true);

  const promotedRestaurents = ["84070", "192416", "157785"];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(SWIGGY_LIST_API);

      const json = await response.json();

      const cards = json?.data?.cards || [];

      const restaurantCard = cards.find(
        (card) =>
          card?.card?.card?.gridElements?.infoWithStyle?.restaurants
      );

      const restaurants =
        restaurantCard?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants || [];

      setListOfRestaurants(restaurants);
      setFilteredRestaurants(restaurants);
    } catch (error) {
      console.log("Error fetching restaurants:", error);
    } finally {
      setLoading(false);
    }
  };

  // Search restaurants
  const handleSearch = () => {
    const filteredList = listOfRestaurants.filter((res) =>
      res.info?.name
        ?.toLowerCase()
        .includes(searchRestaurants.toLowerCase())
    );

    setFilteredRestaurants(filteredList);
  };

  // Show top-rated restaurants
  const handleTopRated = () => {
    const filteredList = listOfRestaurants.filter(
      (res) => Number(res.info?.avgRating) >= 4
    );

    setFilteredRestaurants(filteredList);
  };

  // Show all restaurants
  const handleReset = () => {
    setFilteredRestaurants(listOfRestaurants);
    setSearchRestaurants("");
  };

  const onlineStatus = useOnlineStatus();

  if (onlineStatus === false)
    return (
      <h1 className="offline-banner">
        Looks like you are offline!! Please check your internet connection...
      </h1>
    );

  if (loading) {
    return <Shimmer />;
  }

  return (
    <div className="body">
      <div className="controls-bar">
        <div className="search">
          <input
            value={searchRestaurants}
            onChange={(e) => setSearchRestaurants(e.target.value)}
            className="search-box"
            placeholder="Search for restaurant, cuisine or a dish"
          />

          <button onClick={handleSearch}>Search</button>
          <button className="reset-btn" onClick={handleReset}>
            Show All
          </button>
        </div>

        <button className="filter-btn" onClick={handleTopRated}>
          Top Rated Restaurant
        </button>
      </div>

      <div className="res-container">
        {filteredRestaurants.length === 0 ? (
          <h3>No restaurants found!</h3>
        ) : (
          filteredRestaurants.map((restaurant) => {
            const isPromoted = promotedRestaurents.includes(
              String(restaurant.info.id)
            );

            return (
              <RestaurantCard
                key={restaurant.info.id}
                resData={restaurant}
                isPromoted={isPromoted}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default Body;
