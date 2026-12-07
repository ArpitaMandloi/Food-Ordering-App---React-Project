# Namaste Food — Food Ordering App

A modern React food ordering web application styled with a clean Zomato-inspired interface. Browse restaurants, filter top-rated spots, search dishes across categorized menus, manage your cart with Redux Toolkit, and place orders.

**Live Demo:** [https://namaste-food-khaki.vercel.app](https://namaste-food-khaki.vercel.app)

---

## Screenshots

### Home — Restaurant Discovery
![Namaste Food Home Page](./screenshots/home.png)

### Restaurant Menu & Live Cart Bar
![Restaurant Menu Page](./screenshots/menu.png)

### Shopping Cart
![Cart Page](./screenshots/cart.png)

### About Page
![About Namaste Food Page](./screenshots/about.png)

### Contact Page
![Contact Us Page](./screenshots/contact.png)

---

## Features

- **Restaurant Listing & Discovery**: Displays nearby restaurants with cuisine tags, ratings, promoted badges, and shimmer loading states.
- **Search & Top-Rated Filter**: Search restaurants by name, reset the list, or filter top-rated restaurants (`4.0★+`).
- **Categorized Restaurant Menus**: View restaurant details and offers, filter dishes in real time, jump between categories via the sidebar, and check veg/non-veg indicators.
- **Redux Cart Management**: Add or remove dishes, adjust quantities from either the menu or `/cart`, view a floating cart bar, and clear or place orders.
- **Multi-Page Navigation & Offline Detection**: Client-side routing for Home (`/`), About (`/about`), Contact Us (`/contact`), Cart (`/cart`), and Restaurant Menu (`/restaurants/:resId`), plus an offline status banner.

---

## Tech Stack

- **Frontend**: React 19, Vite 8
- **Routing**: React Router DOM 7
- **State Management**: Redux Toolkit & React Redux
- **Testing & Linting**: Vitest, React Testing Library, Oxlint

---

## Project Structure

```text
Food ordering app project/
├── screenshots/                 # App screenshots used in README
├── my-app/
│   ├── public/
│   │   └── logo.svg             # Namaste Food brand logo
│   ├── src/
│   │   ├── components/          # Header, Body, RestaurantCard, RestaurentMenu, Cart, About, Contact, Shimmer, Error
│   │   ├── data/                # Fallback menu data
│   │   ├── utils/               # Redux store, cart slice, custom hooks, constants
│   │   ├── App.jsx              # Router configuration & root layout
│   │   └── App.css              # Global Zomato-inspired styling
│   ├── vite.config.js           # Vite + API proxy + Vitest configuration
│   └── package.json
└── README.md
```

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/ArpitaMandloi/Food-Ordering-App---React-Project.git
   cd "Food-Ordering-App---React-Project/my-app"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Run tests & production build**
   ```bash
   npm run test:run
   npm run build
   npm run lint
   ```
