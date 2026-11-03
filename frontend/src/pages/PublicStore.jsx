// src/pages/PublicStore.jsx
//
// A published storefront at /s/<slug>. No login needed. Uses the same Storefront component as the
// editor preview, plus page title / description / icon / share image from the SEO settings.

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Storefront from "../Templates/Storefront";
import { configFromDoc } from "../Editor/storeConfig";
import { apiFetch } from "../utils/api";
import NotFound from "./NotFound";

function upsertTag(selector, create) {
    let el = document.head.querySelector(selector);
    const created = !el;
    if (!el) {
        el = create();
        document.head.appendChild(el);
    }
    return { el, created };
}

// writes the SEO details into <head> and puts everything back when the page is left
function useSeo(config) {
    useEffect(() => {
        if (!config) return;
        const { seo, storeName } = config;
        const previousTitle = document.title;
        const touched = [];

        document.title = seo.title || storeName;

        const setMeta = (attr, key, content) => {
            if (!content) return;
            const { el, created } = upsertTag(`meta[${attr}="${key}"]`, () => {
                const m = document.createElement("meta");
                m.setAttribute(attr, key);
                return m;
            });
            const before = el.getAttribute("content");
            el.setAttribute("content", content);
            touched.push(() => (created ? el.remove() : el.setAttribute("content", before ?? "")));
        };

        setMeta("name", "description", seo.description);
        setMeta("property", "og:title", seo.title || storeName);
        setMeta("property", "og:description", seo.description);
        setMeta("property", "og:image", seo.shareImage);
        setMeta("property", "og:type", "website");

        if (seo.favicon) {
            const { el, created } = upsertTag('link[rel="icon"]', () => {
                const l = document.createElement("link");
                l.rel = "icon";
                return l;
            });
            const before = el.getAttribute("href");
            el.setAttribute("href", seo.favicon);
            touched.push(() => (created ? el.remove() : el.setAttribute("href", before ?? "")));
        }

        return () => {
            document.title = previousTitle;
            touched.forEach((undo) => undo());
        };
    }, [config]);
}

function PublicStore() {
    const { slug } = useParams();
    const [result, setResult] = useState({ slug: null, config: null, notFound: false, error: "" });

    useEffect(() => {
        let cancelled = false;
        apiFetch(`/public/${encodeURIComponent(slug)}`, { auth: false })
            .then((res) => !cancelled && setResult({ slug, config: configFromDoc(res.data), notFound: false, error: "" }))
            .catch((err) => !cancelled && setResult({ slug, config: null, notFound: err.status === 404, error: err.message }));
        return () => {
            cancelled = true;
        };
    }, [slug]);

    const current = result.slug === slug ? result : null;
    useSeo(current?.config || null);

    if (!current) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-white">
                <span className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-transparent" />
            </div>
        );
    }
    if (current.notFound) return <NotFound title="This store is not available" text="It may not be published yet, or the address may have changed." />;
    if (!current.config) return <NotFound title="Something went wrong" text={current.error || "We could not load this store. Please try again later."} />;

    return <Storefront config={current.config} />;
}

export default PublicStore;
