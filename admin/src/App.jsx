import { Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import AdminCheckAuth from "./components/AdminCheckAuth";
import AdminLogin from "./pages/auth/login";
import AdminAuthLayout from "./components/auth/layout";
import AdminLayout from "./components/Admin/layout";


import AdminHome from "./pages/admin/AdminHome";
import { adminCheckAuth } from "./store/authSlice";



import AdminUsers from "./pages/admin/AdminUser";

// Product
import AdminProducts from "./pages/admin/AdminProduct";
import AdminOrders from "./pages/admin/orders";
import AdminCategory from "./pages/admin/AdminCategory";
import AdminBrand from "./pages/admin/AdminBrand";
// Component
import AdminBanner from "./pages/admin/AdminBanner";

function App() {
  const { user, isAuthenticated, isLoading } = useSelector((state) => state.adminAuth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(adminCheckAuth());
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
        {/* 👇 Root path logic */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/admin/home" />
            ) : (
              <Navigate to="/auth/login" />
            )
          }
        />

        {/* Auth routes */}
        <Route
          path="/auth"
          element={
            <AdminCheckAuth isAuthenticated={isAuthenticated}>
              <AdminAuthLayout />
            </AdminCheckAuth>
          }
        >
          <Route path="login" element={<AdminLogin />} />
        </Route>


        <Route
          path="/admin"
          element={
            <AdminCheckAuth isAuthenticated={isAuthenticated}>
              <AdminLayout />
            </AdminCheckAuth>
          }
        >
          <Route path="home" element={<AdminHome />} />
          <Route path="user" element={<AdminUsers />} />


          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />

          <Route path="categories" element={<AdminCategory />} />
          <Route path="brands" element={<AdminBrand />} />
          <Route path="banner" element={<AdminBanner />} />

        </Route>


        {/* 404 */}
        <Route path="*" element={<div className="text-white p-4">404 Not Found</div>} />
      </Routes>

      <Toaster richColors position="top-right" />
    </div>
  );
}

export default App;