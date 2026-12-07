import { Link } from "react-router-dom";
import { LOGO_URL } from "../utils/constants";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <div className="about-brand-lockup">
          <img className="about-logo" src={LOGO_URL} alt="Namaste Food logo" />
          <span className="about-brand-name">
            Namaste <span>Food</span>
          </span>
        </div>

        <h1>About Namaste Food</h1>
        <p>
          Discover top-rated restaurants near you, explore categorized menus, and
          order your favorite dishes with a fast, clean experience.
        </p>
      </div>

      <div className="about-cards">
        <div className="about-card">
          <span className="about-card-icon">🍽️</span>
          <h2>Curated Restaurants</h2>
          <p>
            Browse nearby restaurants with ratings, cuisines, and featured
            promoted picks in one clean view.
          </p>
        </div>

        <div className="about-card">
          <span className="about-card-icon">🔍</span>
          <h2>Quick Search &amp; Filters</h2>
          <p>
            Search restaurants by name or filter for top-rated places rated 4.0★
            and above in a single click.
          </p>
        </div>

        <div className="about-card">
          <span className="about-card-icon">🛒</span>
          <h2>Easy Menu &amp; Cart</h2>
          <p>
            Explore dish categories, check veg and non-veg options, adjust item
            quantities, and place your order smoothly.
          </p>
        </div>
      </div>

      <div className="about-banner">
        <div>
          <h2>Hungry? Let&apos;s find something delicious.</h2>
          <p>Browse live restaurants and menus available near you right now.</p>
        </div>

        <Link to="/" className="about-cta-btn">
          Browse Restaurants
        </Link>
      </div>
    </div>
  );
};

export default About;
