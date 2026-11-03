// src/utils/api.js
//
// One place for every request to the backend: base URL, auth header, JSON parsing, errors.
// Set VITE_API_URL in frontend/.env when the API is not on http://localhost:5000.

export const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
export const API_URL = `${API_ORIGIN}/api`;

const TOKEN_KEY = "token";
const USER_KEY = "user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export function getStoredUser() {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
        return null;
    }
}

export function saveSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}

export class ApiError extends Error {
    constructor(message, status = 0) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

export const isUnauthorized = (err) => err instanceof ApiError && err.status === 401;

export async function apiFetch(path, { method = "GET", body, auth = true, signal } = {}) {
    const headers = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";

    if (auth) {
        const token = getToken();
        if (!token) throw new ApiError("Please log in to continue", 401);
        headers.Authorization = `Bearer ${token}`;
    }

    let res;
    try {
        res = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body === undefined ? undefined : JSON.stringify(body),
            signal,
        });
    } catch (err) {
        if (err.name === "AbortError") throw err;
        throw new ApiError("Cannot reach the server. Is the backend running?", 0);
    }

    const data = await res.json().catch(() => null);

    if (res.status === 401 && auth) clearSession();
    if (!res.ok || (data && data.success === false)) {
        throw new ApiError(data?.message || `Request failed (${res.status})`, res.status);
    }
    return data;
}

// ---------- image uploads ----------
export const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
export const MAX_UPLOAD_MB = 5;

export async function uploadImageFile(file) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        throw new ApiError("Please choose a PNG, JPG, GIF or WebP image", 400);
    }
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
        throw new ApiError(`Image is too large (max ${MAX_UPLOAD_MB} MB)`, 413);
    }
    const token = getToken();
    if (!token) throw new ApiError("Please log in to upload images", 401);

    let res;
    try {
        res = await fetch(`${API_URL}/upload`, {
            method: "POST",
            headers: { "Content-Type": file.type, Authorization: `Bearer ${token}` },
            body: file,
        });
    } catch {
        throw new ApiError("Cannot reach the server. Is the backend running?", 0);
    }
    const data = await res.json().catch(() => null);
    if (res.status === 401) clearSession();
    if (!res.ok || !data?.success) throw new ApiError(data?.message || "Upload failed", res.status);
    return data.url;
}

export const listUploads = async () => (await apiFetch("/upload")).data;
export const deleteUpload = (name) => apiFetch(`/upload/${encodeURIComponent(name)}`, { method: "DELETE" });
