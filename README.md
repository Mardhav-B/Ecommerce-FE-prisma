# E-commerce Frontend

A modern React frontend for an e-commerce application featuring product listing and product detail pages (PDP) with backend API integration.

## Features

- **Product Listing Page**: Grid layout displaying all products with images and prices
- **Product Detail Page (PDP)**: Detailed view of individual products with full descriptions
- **Responsive Design**: Mobile-friendly layout that works on all screen sizes
- **TanStack Query**: Efficient data fetching and caching
- **React Router**: Client-side routing between product list and detail pages
- **TypeScript**: Full type safety throughout the application
- **Backend Integration**: Configurable API endpoints for production backend

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TanStack Query** - Data fetching and state management
- **React Router** - Client-side routing
- **Express + Prisma Backend** - API data source

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository and navigate to the frontend directory:

   ```bash
   cd ecommerce-orm/FE
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5174`

## Project Structure

```
src/
├── components/
│   ├── ProductList.tsx    # Product listing page component
│   └── ProductDetail.tsx  # Product detail page component
├── App.tsx               # Main app component with routing
├── App.css               # Component-specific styles
├── index.css             # Global styles
└── main.tsx             # App entry point with providers
```

## API Integration

The application fetches product data from your backend API:

- **Products List**: `GET /api/products`
- **Product Details**: `GET /api/products/{id}`

### Backend Integration

The frontend is configured to work with your Express + Prisma backend. To integrate:

1. **Update Environment Variables**:
   ```bash
   # In .env file
   VITE_API_URL=https://your-render-app-name.onrender.com
   ```

2. **Backend API Endpoints Used**:
   - `GET /api/products` - Fetch all products
   - `GET /api/products/:id` - Fetch single product

3. **Data Structure**:
   ```typescript
   interface Product {
     id: number;
     title: string;
     price: number;
     description: string;
     productImg: string;
     createdAt: string;
     updatedAt: string;
   }
   ```

4. **CORS Configuration**: Ensure your backend allows requests from the frontend domain.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Product Listing

- Displays products in a responsive grid
- Shows product image, title, price, category, and rating
- Click "View Details" to navigate to PDP
- Loading states and error handling

### Product Detail Page

- Full product information display
- Large product image
- Detailed description
- Price and rating information
- "Add to Cart" button (UI only)
- Back navigation to product list

## Styling

The application uses modern CSS with:

- CSS Grid for responsive layouts
- Flexbox for component alignment
- Hover effects and transitions
- Mobile-first responsive design
- Clean, modern aesthetic suitable for e-commerce

## Future Enhancements

- Shopping cart functionality
- User authentication
- Product search and filtering
- Product categories navigation
- Checkout process
- Integration with backend API (currently using FakeStore API)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
# Ecommerce-FE-prisma
