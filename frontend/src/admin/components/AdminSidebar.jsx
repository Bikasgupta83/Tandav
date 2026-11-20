
import {
    LayoutDashboard,
    Users,
    ShieldCheck,
    Store,
    PanelsTopLeft,
    Package,
    CreditCard,
    Receipt,
    Settings,
    Activity,
    LogOut,
    Ticket,
    Bell,
    Database,
    LifeBuoy,
    BarChart3,
    X,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { apiFetch, clearSession } from "../../utils/api";

const AdminSidebar = ({ onNavigate, onClose }) => {
    const navigate = useNavigate();
    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    const handleLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);
        setLogoutError("");

        try {
            await apiFetch("/auth/logout", {
                method: "POST",
            });

            clearSession();

            navigate("/login", { replace: true });

        } catch (error) {
            setLogoutError(
                error.message || "Unable to logout. Please try again."
            );
        } finally {
            setLoggingOut(false);
        }
    };

    const menuGroups = [
        {
            title: "OVERVIEW",
            items: [
                { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
                { name: "Analytics", icon: BarChart3, path: "/admin/analytics" },
            ],
        },
        {
            title: "ADMIN MANAGEMENT",
            items: [
                { name: "Sub Admins", icon: ShieldCheck, path: "/admin/sub-admins" },
                { name: "Permissions", icon: Users, path: "/admin/permissions" },
            ],
        },
        {
            title: "PLATFORM MANAGEMENT",
            items: [
                { name: "Users", icon: Users, path: "/admin/users" },
                { name: "Stores", icon: Store, path: "/admin/stores" },
                { name: "Templates", icon: PanelsTopLeft, path: "/admin/templates" },
                { name: "Products", icon: Package, path: "/admin/products" },
                { name: "Subscriptions", icon: CreditCard, path: "/admin/subscriptions" },
                { name: "Payments", icon: Receipt, path: "/admin/payments" },
            ],
        },
        {
            title: "SYSTEM MANAGEMENT",
            items: [
                { name: "Activity Logs", icon: Activity, path: "/admin/activity-logs" },
                { name: "Database Overview", icon: Database, path: "/admin/database-overview" },
                { name: "Support", icon: LifeBuoy, path: "/admin/support" },
                { name: "Coupons", icon: Ticket, path: "/admin/coupons" },
                { name: "Notifications", icon: Bell, path: "/admin/notifications" },
                { name: "Settings", icon: Settings, path: "/admin/settings" },
            ],
        },
    ];

    return (
        <aside className="w-full h-full bg-white border-r border-gray-200 flex flex-col">


            {/* Logo */}
            <div className="h-20 min-h-20 px-6 flex items-center justify-between border-b border-gray-100">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center">
                        <img
                            src="/logo.png"
                            alt="Tandav"
                            className="w-full h-full object-contain"
                        />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-gray-900">TANDAV</h1>
                        <p className="text-xs text-orange-600 font-semibold">
                            SUPER ADMIN
                        </p>
                    </div>
                </div>

                {/* Close Sidebar - Mobile */}
                <button
                    onClick={onClose}
                    className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition"
                    aria-label="Close sidebar"
                >
                    <X size={21} />
                </button>

            </div>


            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
                {menuGroups.map((group) => (
                    <div key={group.title}>
                        <p className="text-[11px] font-bold text-gray-400 mb-3 px-3">
                            {group.title}
                        </p>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.name}
                                        to={item.path}
                                        onClick={onNavigate}
                                        className={({ isActive }) =>
                                            `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${isActive
                                                ? "bg-orange-50 text-orange-600"
                                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                            }`
                                        }
                                    >
                                        <Icon size={19} />
                                        {item.name}
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-gray-100">

                {logoutError && (
                    <p className="mb-2 px-2 text-xs text-red-500">
                        {logoutError}
                    </p>
                )}

                <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex items-center gap-3 text-sm text-red-500 hover:bg-red-50 w-full p-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <LogOut size={19} />

                    {loggingOut ? "Logging out..." : "Logout"}
                </button>

            </div>
        </aside>
    );
};

export default AdminSidebar;
