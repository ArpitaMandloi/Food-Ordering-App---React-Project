
import { Link } from "react-router-dom";

const RestaurantCard = ({ resData , isPromoted }) => {
  const { id, name, cuisines, avgRating, cloudinaryImageId } =
    resData.info;

  const imageUrl =
    "https://media-assets.swiggy.com/swiggy/image/upload/" +
    cloudinaryImageId;

  return (
    <Link to={"/restaurants/" + id} className="res-link">
      <div className="res-card">
        <div className="res-image-wrap">
          {isPromoted && <label className="promoted-label">Promoted</label>}
          <img className="res-logo" src={imageUrl} alt={name} />
        </div>

        <div className="res-card-content">
          <div className="res-card-header">
            <h3>{name}</h3>
            {avgRating && (
              <span className="res-rating-badge">{avgRating} ★</span>
            )}
          </div>

          <h4>{cuisines?.join(", ")}</h4>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;

