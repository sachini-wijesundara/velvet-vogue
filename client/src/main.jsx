// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import Women from "./pages/women.jsx";
import Men from "./pages/Men.jsx";
import Unisex from "./pages/Unisex.jsx";
import About from "./pages/About.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Contact from "./pages/Contact.jsx";
import Account from "./pages/Account.jsx";
import NotFound from "./pages/NotFound.jsx";
import { CartProvider } from "./context/CartContext.jsx";

// IMPORTANT: Navbar must be rendered inside <App /> so it’s within CartProvider
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "women", element: <Women /> },
      { path: "unisex", element: <Unisex /> },
      { path: "men", element: <Men /> },
      { path: "about", element: <About /> },
      { path: "shop", element: <Shop /> },
      { path: "product/:slug", element: <ProductDetails /> },
      { path: "cart", element: <Cart /> },
      { path: "contact", element: <Contact /> },
      { path: "account", element: <Account /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Cart state is available to the whole app, including Navbar inside <App /> */}
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </React.StrictMode>
);
