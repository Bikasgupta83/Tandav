import { Navigate, Route, Routes } from "react-router-dom";

import RequireAuth from "./components/RequireAuth";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import PublicStore from "./pages/PublicStore";
import Signup from "./pages/Signup";
import GoogleCallback from "./pages/GoogleCallback";

import TemplateEditor from "./Editor/TemplateEditor";
import LandingPage from "./pages/LandingPage";

import { getToken } from "./utils/api";

export default function App() {
    const isAuthenticated = Boolean(getToken());

    return (
        <Routes>
            {/* Default Route */}
            <Route
                path="/"
                element={
                    <Navigate
                        to={isAuthenticated ? "/dashboard" : "/landing"}
                        replace
                    />
                }
            />

            <Route
                path="/landing"
                element={
                    isAuthenticated
                        ? <Navigate to="/dashboard" replace />
                        : <LandingPage />
                }
            />

            <Route path="/login" element={<Login />} />

            <Route
                path="/auth/google/callback"
                element={<GoogleCallback />}
            />

            <Route path="/signup" element={<Signup />} />

            <Route
                path="/dashboard"
                element={
                    <RequireAuth>
                        <Dashboard />
                    </RequireAuth>
                }
            />

            <Route
                path="/editor"
                element={<Navigate to="/dashboard" replace />}
            />

            <Route
                path="/editor/:storeId"
                element={
                    <RequireAuth>
                        <TemplateEditor />
                    </RequireAuth>
                }
            />

            <Route path="/s/:slug" element={<PublicStore />} />

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}