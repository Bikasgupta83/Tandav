import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Logo() {
    return (
        <Link to="/dashboard" className="flex items-center gap-2.5 no-underline">
            <img
                src="/logo.png"
                alt="Tandav Logo"
                className="h-8 w-auto object-contain"
            />
            <span className="font-bold text-lg tracking-tight text-[#E6B13D]">
                Tandav
            </span>
        </Link>
    );
}

export default function Dashboard() {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("Entrepreneur");
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        // 1. Handle Google OAuth Token from URL query params
        const queryParams = new URLSearchParams(window.location.search);
        const tokenFromUrl = queryParams.get("token");

        if (tokenFromUrl) {
            localStorage.setItem("token", tokenFromUrl);
            window.history.replaceState({}, document.title, "/dashboard");
        }

        // 2. Check if token exists, otherwise redirect to login
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        // 3. Load user name from localStorage if available
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            try {
                const parsedUser = JSON.parse(savedUser);
                if (parsedUser.name) {
                    setUserName(parsedUser.name);
                }
            } catch (e) {
                console.error("Failed to parse user data");
            }
        }

        // 4. Fetch real store configurations from backend API using /all endpoint
        const fetchStores = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/config/all", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    // Map backend `data.data` array to match UI needs
                    const formattedStores = (data.data || []).map((store) => ({
                        id: store._id,
                        name: store.storeName || "My Store",
                        subdomain: store.subdomain || `${store.storeName?.toLowerCase().replace(/\s+/g, "-") || "store"}.tandav.com`,
                        template: store.templateId || "Fashion Store",
                        status: "Published",
                        updatedAt: "Just now",
                        visitors: "0",
                        sales: "$0.00",
                    }));
                    setStores(formattedStores);
                } else {
                    setError(data.message || "Failed to load stores");
                }
            } catch (err) {
                console.error("Server connection error:", err);
                setError("Unable to connect to server.");
            } finally {
                setLoading(false);
            }
        };

        fetchStores();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    const handleCreateNewStore = () => {
        navigate("/editor");
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
            {/* Dashboard Top Navbar */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Logo />

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Workspace Active</span>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content Container */}
            <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
                {/* Welcome Banner */}
                <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-2">
                        <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                            Welcome back, {userName}! 👋
                        </span>
                        <h1 className="text-3xl font-extrabold tracking-tight">
                            Manage Your Digital Storefronts
                        </h1>
                        <p className="text-orange-100 text-xs md:text-sm max-w-xl leading-relaxed">
                            Create new multi-tenant websites, customize sections via the visual editor, and track your store analytics effortlessly.
                        </p>
                    </div>
                    <button
                        onClick={handleCreateNewStore}
                        className="bg-white text-orange-600 hover:bg-orange-50 font-bold text-xs md:text-sm px-6 py-3.5 rounded-2xl shadow-md transition flex items-center gap-2 shrink-0 cursor-pointer"
                    >
                        + Create New Store
                    </button>
                </div>

                {/* Quick Metrics / Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
                        <span className="text-xs font-medium text-slate-400">Total Storefronts</span>
                        <h3 className="text-2xl font-extrabold text-slate-900">{stores.length}</h3>
                        <p className="text-[11px] text-emerald-600 font-medium">Active subdomains live</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
                        <span className="text-xs font-medium text-slate-400">Total Visitors (30d)</span>
                        <h3 className="text-2xl font-extrabold text-slate-900">1,245</h3>
                        <p className="text-[11px] text-emerald-600 font-medium">↑ 14% vs last month</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
                        <span className="text-xs font-medium text-slate-400">Total Store Revenue</span>
                        <h3 className="text-2xl font-extrabold text-slate-900">$1,420.00</h3>
                        <p className="text-[11px] text-emerald-600 font-medium">Updated just now</p>
                    </div>
                </div>

                {/* Stores Section Header */}
                <div className="flex items-center justify-between pt-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Your Storefronts</h2>
                        <p className="text-xs text-slate-500">Select a store to launch the visual template editor or view its live site.</p>
                    </div>
                </div>

                {error && (
                    <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-12 text-slate-500 text-sm">Loading your storefronts...</div>
                ) : (
                    /* Stores List Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {stores.map((store) => (
                            <div
                                key={store.id}
                                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between"
                            >
                                <div className="p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="bg-orange-50 text-orange-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-orange-100">
                                            {store.template}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium bg-emerald-50 px-2.5 py-0.5 rounded-full">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {store.status}
                                        </span>
                                    </div>

                                    <div className="space-y-1">
                                        <h3 className="font-bold text-slate-900 text-lg">{store.name}</h3>
                                        <p className="text-xs font-mono text-orange-600">{store.subdomain}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                                        <div>
                                            <span className="text-slate-400 block text-[10px]">Visitors</span>
                                            <span className="font-bold text-slate-800">{store.visitors}</span>
                                        </div>
                                        <div>
                                            <span className="text-slate-400 block text-[10px]">Sales</span>
                                            <span className="font-bold text-slate-800">{store.sales}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                                    <button
                                        onClick={() => navigate(`/editor?storeId=${store.id}`)}
                                        className="flex-1 bg-white border border-slate-200 hover:border-orange-500 text-slate-700 hover:text-orange-600 font-medium text-xs py-2 rounded-xl transition shadow-2xs text-center cursor-pointer"
                                    >
                                        Edit Store
                                    </button>
                                    <button
                                        onClick={() => window.open(`/store/${store.id}`, "_blank")}
                                        className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-medium text-xs py-2 rounded-xl transition shadow-sm text-center cursor-pointer"
                                    >
                                        Visit Live →
                                    </button>
                                </div>
                            </div>
                        ))}

                        {/* Create New Store Placeholder Card */}
                        <div
                            onClick={handleCreateNewStore}
                            className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-3 bg-slate-50/50 hover:bg-orange-50/20 transition cursor-pointer group min-h-[260px]"
                        >
                            <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xl font-bold group-hover:scale-110 transition">
                                +
                            </div>
                            <h4 className="font-bold text-slate-900 text-base">Create Another Store</h4>
                            <p className="text-xs text-slate-500 max-w-xs">
                                Choose from fashion, grocery, tech, or beauty templates and launch a brand new subdomain.
                            </p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}