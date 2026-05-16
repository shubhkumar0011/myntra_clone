# Myntra Clone - Fashion E-Commerce Frontend

A modern responsive apparel marketplace frontend built with React, Vite, Bootstrap 5, and Context API.

## Features

- Responsive homepage with hero carousel, category cards, trending collections, and brand highlights
- Product listing page with filters for category, brand, price, rating, discount, color, and size
- Sorting by price, popularity, newest arrivals, rating, and discount
- Wishlist and cart support with persistent `localStorage` state
- Product detail page with size/color selection and quick add actions
- Multi-step checkout flow with order review and confirmation
- Authentication UI mockup with login, signup, and profile pages

## Installation

Install local dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application at:

```bash
http://localhost:5173
```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the app for production
- `npm run preview` — Preview the production build locally

## Project Structure

- `src/main.jsx` — React app entry point
- `src/App.jsx` — Routes and global providers
- `src/context/` — Context providers for cart, wishlist, filters, and search
- `src/components/` — Reusable UI components
- `src/pages/` — Page views for home, products, cart, wishlist, checkout, profile, and more
- `src/services/` — Mock data and API utility functions
- `src/styles/` — Component-specific CSS files

## Notes

- Product catalog is mocked in `src/services/mockData.js`
- Cart and wishlist states are stored in browser `localStorage`
- This is a frontend-only clone demonstration and does not include a backend API

## Technologies

- React
- Vite
- React Router DOM
- Bootstrap 5
- React Icons
- Context API
- CSS3

## License

This project is provided for learning and demonstration purposes.
