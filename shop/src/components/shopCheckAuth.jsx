import { Navigate, useLocation } from "react-router-dom";

function ShopCheckAuth({ isAuthenticated, children }) {
    const location = useLocation();

    const publicPaths = [
        "/auth/login",
        "/auth/register",
        "/auth/forgot-password",
        "/auth/reset-password",
    ];

    const isPublicPath = publicPaths.includes(location.pathname);

    // If NOT logged in and NOT on public path → redirect to login
    if (!isAuthenticated && !isPublicPath) {
        return <Navigate to="/auth/login" />;
    }

    // If logged in and trying to access a public path → redirect to /shop/home
    if (isAuthenticated && isPublicPath) {
        return <Navigate to="/shop/home" />;
    }

    return <>{children}</>;
}

export default ShopCheckAuth;
