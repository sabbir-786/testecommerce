import { Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { shopCheckAuth } from "./store/shopAuthSlice";

import ShopLayout from "./components/shop/layout";
import ShopHome from "./pages/shop/ShopHome";
import ProductDetails from "./pages/shop/ShopProductDetails";
import Cart from "./pages/shop/ShopCart";
import ShoppingCheckout from "./pages/shop/checkout";
import ShoppingAccount from "./pages/shop/account";

function App() {
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.shopAuth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(shopCheckAuth());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1>Loading</h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col overflow-hidden bg-black min-h-screen select-none outline-none">
      <Routes>
        <Route
          path="/"
          element={
            <Navigate to="/shop/home" />
          }
        />

        <Route
          path="/shop"
          element={
            <ShopLayout />
          }
        >
          <Route path="home" element={<ShopHome />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<ShoppingCheckout />} />
          <Route path="account" element={<ShoppingAccount />} />
          <Route path="product/:id" element={<ProductDetails />} />
        </Route>


        {/* 404 */}
        <Route path="*" element={<div className="text-white p-4">404 Not Found</div>} />
      </Routes>

      <Toaster richColors position="top-right" />
    </div>
  );
}

export default App;