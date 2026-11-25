import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import Storefront from "../Templates/Storefront";
import EditorSidebar from "./Sidebar/EditorSidebar";
import PropertiesInspector from "./Properties/PropertiesInspector";
import TopToolbar from "./Toolbar/TopToolbar";
import { AddSectionModal, NewStoreModal, PublishModal } from "./modals";
import { configFromDoc, configToPayload } from "./storeConfig";
import { apiFetch, getStoredUser, isUnauthorized } from "../utils/api";
import { useHistoryState } from "../utils/useHistoryState";
import CanvasWorkspace from "./Canvas/CanvasWorkspace";
import CanvasRenderer from "./Canvas/CanvasRenderer";
import { createDroppedElement } from "./elementConfig";

const EMPTY_CONFIG = configFromDoc({});

const CORE_SECTION_KEYS = new Set([
  "navbar",
  "hero",
  "products",
  "about",
  "testimonials",
  "footer",
]);

function getTargetSectionId(el, fallback = "hero") {
  return el?.sectionId || el?.props?.sectionId || fallback || "hero";
}

function addElementToSection(prevConfig, newElement) {
  const sectionId = getTargetSectionId(newElement, "hero");
  const normalizedEl = {
    ...newElement,
    sectionId,
    props: { ...(newElement.props || {}), sectionId },
  };

  if (CORE_SECTION_KEYS.has(sectionId)) {
    const currentSec = prevConfig[sectionId] || {};
    return {
      ...prevConfig,
      [sectionId]: {
        ...currentSec,
        elements: [...(currentSec.elements || []), normalizedEl],
      },
    };
  }

  const currentCustom = prevConfig.custom?.[sectionId] || {};
  return {
    ...prevConfig,
    custom: {
      ...(prevConfig.custom || {}),
      [sectionId]: {
        ...currentCustom,
        elements: [...(currentCustom.elements || []), normalizedEl],
      },
    },
  };
}

export default function TemplateEditor() {
  const { storeId } = useParams();
  const navigate = useNavigate();
  const user = getStoredUser();

  const {
    state: config,
    set: setConfig,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
  } = useHistoryState(EMPTY_CONFIG);

  const [loaded, setLoaded] = useState({ id: null, error: "" });
  const [meta, setMeta] = useState({ published: false, slug: "" });
  const [savedConfig, setSavedConfig] = useState(null);
  const [saving, setSaving] = useState(false);

  const [selectedElement, setSelectedElement] = useState({
    type: "section",
    id: "hero",
  });
  const [viewport, setViewport] = useState("responsive");
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(true);
  const [leftWidth, setLeftWidth] = useState(360);
  const [rightWidth, setRightWidth] = useState(320);
  const [modal, setModal] = useState(null);
  const [modalBusy, setModalBusy] = useState(false);
  const [modalError, setModalError] = useState("");

  const isResizingLeft = useRef(false);
  const isResizingRight = useRef(false);
  const savingRef = useRef(false);

  const location = useLocation();
  const hashId = useMemo(() => {
    try {
      return decodeURIComponent(location.hash.replace(/^#/, ""));
    } catch {
      return "";
    }
  }, [location.hash]);

  const setActiveSection = useCallback(
    (id) =>
      navigate(
        {
          pathname: location.pathname,
          search: location.search,
          hash: id ? `#${id}` : "",
        },
        { replace: true },
      ),
    [navigate, location.pathname, location.search],
  );

  const handleAddElement = useCallback(
    (newElement) => {
      if (!newElement) return;
      const sectionId = getTargetSectionId(newElement, hashId || "hero");
      const item = {
        ...newElement,
        sectionId,
        props: { ...(newElement.props || {}), sectionId },
      };
      setConfig((prev) => addElementToSection(prev, item));
      setSelectedElement({ type: "element", id: item.id });
      setIsPropertiesOpen(true);
    },
    [setConfig, hashId],
  );

  const handleUpdateElement = useCallback(
    (elementId, patch) => {
      setConfig((prev) => {
        let foundElement = null;
        let currentBucket = null; // { kind: "core" | "custom" | "root", key?: string }

        for (const key of CORE_SECTION_KEYS) {
          const els = prev[key]?.elements;
          if (Array.isArray(els)) {
            const match = els.find((el) => el.id === elementId);
            if (match) {
              foundElement = match;
              currentBucket = { kind: "core", key };
              break;
            }
          }
        }

        if (!foundElement && prev.custom && typeof prev.custom === "object") {
          for (const [customId, sec] of Object.entries(prev.custom)) {
            const els = sec?.elements;
            if (Array.isArray(els)) {
              const match = els.find((el) => el.id === elementId);
              if (match) {
                foundElement = match;
                currentBucket = { kind: "custom", key: customId };
                break;
              }
            }
          }
        }

        if (!foundElement && Array.isArray(prev.elements)) {
          const match = prev.elements.find((el) => el.id === elementId);
          if (match) {
            foundElement = match;
            currentBucket = { kind: "root" };
          }
        }

        if (!foundElement) return prev;

        const fallbackSection =
          currentBucket?.kind === "core" || currentBucket?.kind === "custom"
            ? currentBucket.key
            : hashId || "hero";

        const targetSectionId =
          patch.sectionId ??
          patch.props?.sectionId ??
          foundElement.sectionId ??
          foundElement.props?.sectionId ??
          fallbackSection;

        const updatedEl = {
          ...foundElement,
          ...patch,
          sectionId: targetSectionId,
          props: {
            ...(foundElement.props || {}),
            ...(patch.props || {}),
            sectionId: targetSectionId,
          },
        };

        const next = {
          ...prev,
          custom: prev.custom ? { ...prev.custom } : {},
        };

        // Remove from all buckets first so we never duplicate an element
        for (const key of CORE_SECTION_KEYS) {
          if (Array.isArray(next[key]?.elements)) {
            next[key] = {
              ...next[key],
              elements: next[key].elements.filter((el) => el.id !== elementId),
            };
          }
        }

        for (const [customId, sec] of Object.entries(next.custom)) {
          if (Array.isArray(sec?.elements)) {
            next.custom[customId] = {
              ...sec,
              elements: sec.elements.filter((el) => el.id !== elementId),
            };
          }
        }

        if (Array.isArray(next.elements)) {
          next.elements = next.elements.filter((el) => el.id !== elementId);
        }

        // Insert into the target core or custom section
        if (CORE_SECTION_KEYS.has(targetSectionId)) {
          const sec = next[targetSectionId] || {};
          next[targetSectionId] = {
            ...sec,
            elements: [...(sec.elements || []), updatedEl],
          };
        } else {
          const sec = next.custom[targetSectionId] || {};
          next.custom[targetSectionId] = {
            ...sec,
            elements: [...(sec.elements || []), updatedEl],
          };
        }

        return next;
      });
    },
    [setConfig, hashId],
  );
  const handleDeleteElement = useCallback(
    (elementId) => {
      setConfig((prev) => {
        const next = { ...prev };

        for (const key of CORE_SECTION_KEYS) {
          const els = next[key]?.elements;
          if (Array.isArray(els) && els.some((el) => el.id === elementId)) {
            next[key] = {
              ...next[key],
              elements: els.filter((el) => el.id !== elementId),
            };
            return next;
          }
        }

        if (next.custom && typeof next.custom === "object") {
          for (const [customId, sec] of Object.entries(next.custom)) {
            const els = sec?.elements;
            if (Array.isArray(els) && els.some((el) => el.id === elementId)) {
              next.custom = {
                ...next.custom,
                [customId]: {
                  ...sec,
                  elements: els.filter((el) => el.id !== elementId),
                },
              };
              return next;
            }
          }
        }

        if (Array.isArray(next.elements)) {
          next.elements = next.elements.filter((el) => el.id !== elementId);
        }

        return next;
      });

      setSelectedElement((prev) =>
        prev?.type === "element" && prev.id === elementId
          ? { type: "section", id: hashId || "hero" }
          : prev,
      );
    },
    [setConfig, hashId],
  );

  useEffect(() => {
    let cancelled = false;
    apiFetch(`/config?storeId=${encodeURIComponent(storeId)}`)
      .then((res) => {
        if (cancelled) return;
        const cfg = configFromDoc(res.data);
        reset(cfg);
        setSavedConfig(cfg);
        setMeta({ published: !!res.data.published, slug: res.data.slug || "" });
        if (!window.location.hash)
          navigate(
            {
              pathname: window.location.pathname,
              search: window.location.search,
              hash: "#hero",
            },
            { replace: true },
          );
        setLoaded({ id: storeId, error: "" });
      })
      .catch((err) => {
        if (cancelled) return;
        if (isUnauthorized(err)) navigate("/login", { replace: true });
        else setLoaded({ id: storeId, error: err.message });
      });
    return () => {
      cancelled = true;
    };
  }, [storeId, navigate, reset]);

  useEffect(() => {
    const onMove = (e) => {
      if (isResizingLeft.current) {
        if (e.clientX > 280 && e.clientX < 500) setLeftWidth(e.clientX);
      }
      if (isResizingRight.current) {
        const newWidth = window.innerWidth - e.clientX;
        if (newWidth > 260 && newWidth < 480) setRightWidth(newWidth);
      }
    };
    const onUp = () => {
      isResizingLeft.current = false;
      isResizingRight.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const save = useCallback(
    async (snapshot) => {
      if (savingRef.current) return;
      savingRef.current = true;
      setSaving(true);
      try {
        await apiFetch(`/config?storeId=${encodeURIComponent(storeId)}`, {
          method: "PATCH",
          body: configToPayload(snapshot),
        });
        setSavedConfig(snapshot);
      } catch (err) {
        console.error("Save failed:", err);
      } finally {
        savingRef.current = false;
        setSaving(false);
      }
    },
    [storeId],
  );

  useEffect(() => {
    if (!loaded.id || savedConfig === config) return;
    const timer = setTimeout(() => {
      save(config);
    }, 800);
    return () => clearTimeout(timer);
  }, [config, loaded.id, savedConfig, save]);

  const publish = async (published, slug) => {
    setModalBusy(true);
    setModalError("");
    try {
      const res = await apiFetch(`/config/${storeId}/publish`, {
        method: "PATCH",
        body: { published, slug },
      });
      setMeta({ published: !!res.data.published, slug: res.data.slug || "" });
      setModal(null);
    } catch (err) {
      setModalError(err.message);
    } finally {
      setModalBusy(false);
    }
  };

  const allCanvasElements = useMemo(() => {
    const list = [...(Array.isArray(config.elements) ? config.elements : [])];
    for (const key of CORE_SECTION_KEYS) {
      if (Array.isArray(config[key]?.elements)) {
        list.push(...config[key].elements);
      }
    }
    if (config.custom && typeof config.custom === "object") {
      for (const sec of Object.values(config.custom)) {
        if (Array.isArray(sec?.elements)) {
          list.push(...sec.elements);
        }
      }
    }
    return list;
  }, [config]);

  if (loaded.error) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <h2 className="font-bold text-gray-900">Failed to load store</h2>
          <p className="mt-1 text-xs text-gray-500">{loaded.error}</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-4 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!loaded.id) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 text-xs text-gray-500 font-medium">
        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-orange-600 border-t-transparent" />{" "}
        Initializing professional editor workspace...
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-gray-100 font-sans select-none">
      <TopToolbar
        config={config}
        meta={meta}
        canUndo={canUndo}
        canRedo={canRedo}
        undo={undo}
        redo={redo}
        saving={saving}
        savedConfig={savedConfig}
        configState={config}
        viewport={viewport}
        setViewport={setViewport}
        onPublish={() => setModal("publish")}
        onNewStore={() => setModal("newStore")}
        navigate={navigate}
      />

      <div className="flex flex-1 overflow-hidden relative">
        <EditorSidebar
          leftWidth={leftWidth}
          config={config}
          setConfig={setConfig}
          activeSection={hashId}
          setActiveSection={setActiveSection}
          setSelectedElement={setSelectedElement}
          openAddModal={() => setModal("addSection")}
        />

        <div
          onMouseDown={(e) => {
            e.preventDefault();
            isResizingLeft.current = true;
          }}
          className="w-1 cursor-col-resize bg-gray-200 hover:bg-orange-500 transition-colors z-10"
        />

        <CanvasWorkspace
          viewport={viewport}
          config={config}
          activeSection={hashId}
          setActiveSection={setActiveSection}
          setSelectedElement={(id) =>
            setSelectedElement({ type: "element", id })
          }
          setIsPropertiesOpen={setIsPropertiesOpen}
          onAddElement={handleAddElement}
          onDeleteElement={handleDeleteElement}
          user={user}
        >
          <CanvasRenderer
            elements={allCanvasElements}
            selectedElement={
              selectedElement?.type === "element" ? selectedElement.id : null
            }
            onSelectElement={(id) => {
              setSelectedElement({ type: "element", id });
              setIsPropertiesOpen(true);
            }}
            onUpdateElement={handleUpdateElement}
            onDeleteElement={handleDeleteElement}
          >
            <Storefront
              config={config}
              editor
              activeSection={hashId}
              onSelectSection={(id) => {
                setActiveSection(id);
                setSelectedElement({ type: "section", id });
                setIsPropertiesOpen(true);
              }}
              isLoggedIn={false}
              user={user}
            />
          </CanvasRenderer>
        </CanvasWorkspace>

        {isPropertiesOpen && (
          <div
            onMouseDown={(e) => {
              e.preventDefault();
              isResizingRight.current = true;
            }}
            className="w-1 cursor-col-resize bg-gray-200 hover:bg-orange-500 transition-colors z-10"
          />
        )}

        {isPropertiesOpen && (
          <PropertiesInspector
            rightWidth={rightWidth}
            selectedElement={selectedElement}
            config={config}
            setConfig={setConfig}
            onClose={() => setIsPropertiesOpen(false)}
          />
        )}
      </div>

      {modal === "newStore" && (
        <NewStoreModal
          onClose={() => setModal(null)}
          onCreate={(name, id) => {}}
          busy={modalBusy}
          error={modalError}
        />
      )}
      {modal === "addSection" && (
        <AddSectionModal
          onClose={() => setModal(null)}
          onAdd={(type, name) => {}}
        />
      )}
      {modal === "publish" && (
        <PublishModal
          store={meta}
          storeName={config.storeName}
          busy={modalBusy}
          error={modalError}
          onClose={() => setModal(null)}
          onPublish={publish}
        />
      )}
    </div>
  );
}
