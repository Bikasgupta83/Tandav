// src/components/RequireAuth.jsx
//
// Sends visitors without a login token to /login (and brings them back afterwards).

import { Navigate, useLocation } from "react-router-dom";
import { getToken } from "../utils/api";

function RequireAuth({ children }) {
    const location = useLocation();
    if (!getToken()) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    return children;
}

export default RequireAuth;
