
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ allowedRole, children }) => {
    const location = useLocation();

    let token = localStorage.getItem("token");
    let role = localStorage.getItem("role");

    // Token clean karein (quotes ya 'null' string handle karein)
    if (token) {
        try {
            token = JSON.parse(token);
        } catch {
            // plain string
        }
    }
    if (!token || token === "null" || token === "undefined") {
        token = null;
    }

    // Role clean karein (extra quotes remove karein)
    if (role) {
        try {
            role = JSON.parse(role);
        } catch {
            role = role.replace(/['"]+/g, '').trim();
        }
    }
    if (role === "null" || role === "undefined") {
        role = null;
    }

    // User login nahi hai -> redirect to '/'
    if (!token) {
        return <Navigate to="/" replace state={{ from: location }} />;
    }

    // User ka role allowed nahi hai -> redirect to '/unauthorised'
    if (allowedRole && !allowedRole.includes(role)) {
        return <Navigate to="/unauthorised" replace />;
    }

    // Sab sahi hai, protected page dikhao
    return children;
};

export default ProtectedRoute;
