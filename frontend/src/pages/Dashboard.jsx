// src/pages/Dashboard.jsx
//
// "My stores": open, view live, duplicate, delete and create stores.

import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NewStoreModal } from "../Editor/modals";
import { buildStarterDoc } from "../Editor/starterTemplates";
import { apiFetch, clearSession, getStoredUser, isUnauthorized } from "../utils/api";
import { BRAND_PALETTES } from "../utils/theme";

function timeAgo(value) {
    const seconds = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 1000));
    if (!Number.isFinite(seconds)) return "";
    if (seconds < 60) return "just now";
    const units = [["day", 86400], ["hour", 3600], ["minute", 60]];
    for (const [name, size] of units) {
        if (seconds >= size) {
            const n = Math.floor(seconds / size);
            return `${n} ${name}${n > 1 ? "s" : ""} ago`;
        }
    }
    return "just now";
}

function StoreCard({ store, busy, onDuplicate, onDelete }) {
    const brand = BRAND_PALETTES[store.theme?.brand] || BRAND_PALETTES.orange;
    const initial = (store.storeName || "?").trim()[0]?.toUpperCase() || "?";

    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
            <div className="relative flex h-28 items-center justify-center" style={{ background: `linear-gradient(135deg, ${brand[100]}, ${brand[400]})` }}>
                <span className="text-4xl font-extrabold text-white/90 drop-shadow">{initial}</span>
                <span className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${store.published ? "bg-emerald-500 text-white" : "bg-white/80 text-gray-600"}`}>
                    {store.published ? "● Live" : "Draft"}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
                <h3 className="truncate text-sm font-bold text-gray-900">{store.storeName || "Unnamed store"}</h3>
                <p className="mt-0.5 truncate text-xs text-gray-500">
                    {store.published && store.slug ? `${window.location.host}/s/${store.slug}` : "Not published yet"}
                </p>
                <p className="mt-1 text-[11px] text-gray-400">Edited {timeAgo(store.updatedAt)}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Link to={`/editor/${store._id}`} className="rounded-lg bg-orange-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-orange-700">Edit</Link>
                    {store.published && store.slug && (
                        <a href={`/s/${store.slug}`} target="_blank" rel="noreferrer" className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50">View live ↗</a>
                    )}
                    <button disabled={busy} onClick={() => onDuplicate(store)} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 cursor-pointer">Duplicate</button>
                    <button disabled={busy} onClick={() => onDelete(store)} className="ml-auto rounded-lg px-2 py-1.5 text-xs font-semibold text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50 cursor-pointer">Delete</button>
                </div>
            </div>
        </div>
    );
}

function Dashboard() {
    const navigate = useNavigate();
    const user = getStoredUser();
    const [state, setState] = useState({ loading: true, stores: [], error: "" });
    const [busyId, setBusyId] = useState(null);
    const [notice, setNotice] = useState("");
    const [showNew, setShowNew] = useState(false);
    const [modalBusy, setModalBusy] = useState(false);
    const [modalError, setModalError] = useState("");

    const handleError = useCallback(
        (err) => {
            if (isUnauthorized(err)) navigate("/login", { replace: true });
            else setNotice(err.message);
        },
        [navigate]
    );

    useEffect(() => {
        let cancelled = false;
        apiFetch("/config/all?summary=1")
            .then((res) => !cancelled && setState({ loading: false, stores: res.data, error: "" }))
            .catch((err) => {
                if (cancelled) return;
                if (isUnauthorized(err)) navigate("/login", { replace: true });
                else setState({ loading: false, stores: [], error: err.message });
            });
        return () => {
            cancelled = true;
        };
    }, [navigate]);

    const logout = () => {
        clearSession();
        navigate("/login", { replace: true });
    };

    const createStore = async (name, starterId) => {
        setModalBusy(true);
        setModalError("");
        try {
            const res = await apiFetch("/config/create", { method: "POST", body: { storeName: name, templateId: starterId, initial: buildStarterDoc(starterId) } });
            navigate(`/editor/${res.data._id}`);
        } catch (err) {
            if (isUnauthorized(err)) navigate("/login", { replace: true });
            else setModalError(err.message);
        } finally {
            setModalBusy(false);
        }
    };

    const duplicate = async (store) => {
        setBusyId(store._id);
        setNotice("");
        try {
            const res = await apiFetch(`/config/${store._id}/duplicate`, { method: "POST" });
            setState((prev) => ({ ...prev, stores: [...prev.stores, res.data] }));
        } catch (err) {
            handleError(err);
        } finally {
            setBusyId(null);
        }
    };

    const remove = async (store) => {
        if (!window.confirm(`Delete "${store.storeName}" permanently? This cannot be undone.`)) return;
        setBusyId(store._id);
        setNotice("");
        try {
            await apiFetch(`/config/${store._id}`, { method: "DELETE" });
            setState((prev) => ({ ...prev, stores: prev.stores.filter((s) => s._id !== store._id) }));
        } catch (err) {
            handleError(err);
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
                    <div className="flex items-center gap-2.5">
                        <img src="/logo.png" alt="" className="h-7 w-7 object-contain" />
                        <span className="text-sm font-bold tracking-tight text-gray-900">Tandav Builder</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="hidden text-xs text-gray-500 sm:inline">{user?.name || user?.email}</span>
                        <button onClick={logout} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 cursor-pointer">Log out</button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-6 py-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">Your stores</h1>
                        <p className="mt-1 text-sm text-gray-500">Build, publish and manage every storefront from one place.</p>
                    </div>
                    <button onClick={() => { setModalError(""); setShowNew(true); }} className="rounded-lg bg-gray-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-black cursor-pointer">+ New store</button>
                </div>

                {notice && (
                    <div role="alert" className="mt-5 flex items-start justify-between gap-3 rounded-lg bg-red-50 p-3 text-xs text-red-600">
                        <span>{notice}</span>
                        <button onClick={() => setNotice("")} aria-label="Dismiss" className="font-bold cursor-pointer">×</button>
                    </div>
                )}

                {state.loading ? (
                    <div className="mt-16 flex justify-center"><span className="h-6 w-6 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" /></div>
                ) : state.error ? (
                    <div className="mt-10 rounded-2xl border border-red-100 bg-white p-8 text-center text-sm text-red-600">{state.error}</div>
                ) : (
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {state.stores.map((store) => (
                            <StoreCard key={store._id} store={store} busy={busyId === store._id} onDuplicate={duplicate} onDelete={remove} />
                        ))}
                        <button
                            onClick={() => { setModalError(""); setShowNew(true); }}
                            className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-white text-sm font-semibold text-gray-500 transition hover:border-orange-400 hover:text-orange-600 cursor-pointer"
                        >
                            <span className="text-3xl leading-none">+</span>
                            <span className="mt-2">Create a new store</span>
                        </button>
                    </div>
                )}
            </main>

            {showNew && <NewStoreModal onClose={() => setShowNew(false)} onCreate={createStore} busy={modalBusy} error={modalError} />}
        </div>
    );
}

export default Dashboard;
