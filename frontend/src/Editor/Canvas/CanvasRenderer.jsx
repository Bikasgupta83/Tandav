import { useEffect, useRef, useState } from "react";
import { isElementPlaceholder } from "../elementConfig";
import { CanvasElementItem } from "./CanvasElementItem";

const TIMES_FONT = { fontFamily: '"Times New Roman", Times, serif' };

const KNOWN_SECTIONS = [
  "navbar",
  "hero",
  "products",
  "about",
  "testimonials",
  "footer",
];

function detectSectionAtPoint(clientX, clientY, fallbackSectionId = "hero") {
  if (typeof document === "undefined") return fallbackSectionId;
  const stack = document.elementsFromPoint(clientX, clientY) || [];

  for (const node of stack) {
    if (!(node instanceof Element)) continue;
    const explicit =
      node.getAttribute("data-section-id") ||
      node.getAttribute("data-section") ||
      node.closest("[data-section-id]")?.getAttribute("data-section-id") ||
      node.closest("[data-section]")?.getAttribute("data-section");
    if (explicit) return explicit;

    const idAttr = node.id || node.closest("[id]")?.id;
    if (
      idAttr &&
      (KNOWN_SECTIONS.includes(idAttr) || idAttr.startsWith("custom-"))
    ) {
      return idAttr.replace(/^custom-/, "");
    }
  }

  return fallbackSectionId;
}

function MediaSymbol({ type, altText }) {
  if (type === "video") {
    return (
      <div className="flex flex-col items-center justify-center gap-1 px-3 py-2 text-gray-700 select-none">
        <svg
          className="h-5 w-5 text-gray-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="5" width="15" height="14" rx="2" />
          <polygon points="17 9 22 6 22 18 17 15 17 9" />
        </svg>
        <span style={TIMES_FONT} className="text-[11px] font-medium">
          {altText || "video"}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-1 px-3 py-2 text-gray-700 select-none">
      <svg
        className="h-5 w-5 text-gray-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span style={TIMES_FONT} className="text-[11px] font-medium">
        {altText || "img"}
      </span>
    </div>
  );
}

export default function CanvasRenderer({
  elements = [],
  selectedElement,
  onSelectElement,
  onUpdateElement,
  onDeleteElement,
  children,
}) {
  const [draggingId, setDraggingId] = useState(null);
  const canvasRef = useRef(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const startPointerDrag = (e, elementId, currentX, currentY) => {
    if (e.target.closest("button, input, textarea, select")) return;
    if (e.button !== undefined && e.button !== 0) return;

    e.preventDefault();
    e.stopPropagation();

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    dragOffsetRef.current = {
      x: e.clientX - canvasRect.left - currentX,
      y: e.clientY - canvasRect.top - currentY,
    };

    setDraggingId(elementId);
    onSelectElement?.(elementId);
  };

  useEffect(() => {
    if (!draggingId) return;

    const existing = elements.find((item) => item.id === draggingId);
    if (!existing) {
      setDraggingId(null);
      return;
    }

    let latestX = existing.x ?? existing.props?.x ?? 40;
    let latestY = existing.y ?? existing.props?.y ?? 90;

    const handlePointerMove = (e) => {
      const canvasRect = canvasRef.current?.getBoundingClientRect();
      if (!canvasRect) return;

      const nextX = Math.max(
        0,
        Math.round(e.clientX - canvasRect.left - dragOffsetRef.current.x),
      );
      const nextY = Math.max(
        0,
        Math.round(e.clientY - canvasRect.top - dragOffsetRef.current.y),
      );

      latestX = nextX;
      latestY = nextY;

      onUpdateElement?.(existing.id, {
        x: nextX,
        y: nextY,
        props: {
          ...(existing.props || {}),
          x: nextX,
          y: nextY,
        },
      });
    };

    const handlePointerUp = (e) => {
      const targetSectionId = detectSectionAtPoint(
        e.clientX,
        e.clientY,
        existing.sectionId || existing.props?.sectionId || "hero",
      );

      onUpdateElement?.(existing.id, {
        x: latestX,
        y: latestY,
        sectionId: targetSectionId,
        props: {
          ...(existing.props || {}),
          x: latestX,
          y: latestY,
          sectionId: targetSectionId,
        },
      });

      setDraggingId(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [draggingId, elements, onUpdateElement]);

  return (
    <div ref={canvasRef} className="relative min-h-full w-full">
      {children}

      {elements.map((el, index) => {
        const isImage = el.type === "image";
        const isVideo = el.type === "video";
        const isMedia = isImage || isVideo;
        const isSquareBox = el.type === "box";

        const rawContent = typeof el.content === "string" ? el.content : "";
        const hasMedia = rawContent.trim().length > 0;
        const altVal =
          typeof el.alt === "string" && el.alt.trim()
            ? el.alt.trim()
            : isVideo
              ? "video"
              : "img";

        const x = el.x ?? el.props?.x ?? 40 + (index % 4) * 36;
        const y = el.y ?? el.props?.y ?? 90 + index * 44;
        const sectionId = el.sectionId || el.props?.sectionId || "hero";

        const placeholderText =
          el.placeholder ||
          (el.type === "heading"
            ? "Enter the heading"
            : el.type === "paragraph"
              ? "Enter paragraph text..."
              : `Enter ${el.name || el.type || "text"}...`);

        const isEmpty = !rawContent.trim();
        const faded =
          typeof isElementPlaceholder === "function"
            ? isElementPlaceholder(el)
            : isEmpty;

        const normalizedEl = {
          ...el,
          x,
          y,
          sectionId,
          placeholder: placeholderText,
          props: { ...(el.props || {}), x, y, sectionId },
        };

        if (isSquareBox) {
          return (
            <CanvasElementItem
              key={el.id}
              element={normalizedEl}
              sectionId={sectionId}
              onDeleteElement={(_secId, elementId) =>
                onDeleteElement?.(elementId)
              }
              onUpdateElement={(_secId, elementId, patch) =>
                onUpdateElement?.(elementId, patch)
              }
              onPointerDownElement={(e, elementId) =>
                startPointerDrag(e, elementId, x, y)
              }
            />
          );
        }

        const positionStyle = {
          position: "absolute",
          left: `${x}px`,
          top: `${y}px`,
          touchAction: "none",
        };

        if (isMedia) {
          return (
            <div
              key={el.id}
              style={positionStyle}
              onPointerDown={(e) => startPointerDrag(e, el.id, x, y)}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(el.id);
              }}
              className={`group z-20 inline-flex items-center justify-center rounded-md border border-dashed cursor-grab active:cursor-grabbing transition ${
                hasMedia ? "p-1 bg-white/25" : "min-h-14 min-w-28 bg-white/35"
              } ${
                selectedElement === el.id
                  ? "border-orange-500 ring-2 ring-orange-400/25"
                  : "border-gray-400/80 hover:border-orange-400"
              }`}
            >
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteElement?.(el.id);
                }}
                title="Remove element"
                aria-label="Remove element"
                className="absolute -top-2.5 -right-2.5 z-30 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-500/25 text-[11px] font-bold text-red-900/80 backdrop-blur-[1px] transition hover:bg-red-500/45"
              >
                ×
              </button>

              {hasMedia ? (
                isVideo ? (
                  <video
                    src={rawContent}
                    draggable={false}
                    controls={!draggingId}
                    className="max-h-56 max-w-xs rounded object-cover select-none"
                  />
                ) : (
                  <img
                    src={rawContent}
                    alt={altVal}
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="max-h-56 max-w-xs rounded object-cover select-none"
                  />
                )
              ) : (
                <MediaSymbol type={el.type} altText={altVal} />
              )}
            </div>
          );
        }

        return (
          <div
            key={el.id}
            style={positionStyle}
            onPointerDown={(e) => startPointerDrag(e, el.id, x, y)}
            onClick={(e) => {
              e.stopPropagation();
              onSelectElement?.(el.id);
            }}
            className={`group z-20 inline-flex w-52 items-center rounded-md border border-dashed px-3 py-1.5 cursor-grab active:cursor-grabbing transition-all ${
              faded ? "opacity-60" : "opacity-85"
            } ${
              selectedElement === el.id
                ? "border-orange-500 bg-orange-50/35 ring-2 ring-orange-400/20"
                : "border-amber-400/80 bg-white/30 hover:border-amber-500 hover:bg-white/45"
            }`}
          >
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onDeleteElement?.(el.id);
              }}
              title="Remove element"
              aria-label="Remove element"
              className="absolute -top-2.5 -right-2.5 z-30 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-500/25 text-[11px] font-bold text-red-900/80 backdrop-blur-[1px] transition hover:bg-red-500/45"
            >
              ×
            </button>

            <input
              type="text"
              value={rawContent}
              placeholder={placeholderText}
              style={TIMES_FONT}
              onPointerDown={(e) => e.stopPropagation()}
              onChange={(e) =>
                onUpdateElement?.(el.id, {
                  content: e.target.value,
                  isPlaceholder: e.target.value.trim().length === 0,
                })
              }
              className={`w-full bg-transparent text-left placeholder:text-gray-600/75 focus:outline-none ${
                el.type === "heading"
                  ? "text-sm font-bold text-gray-800"
                  : "text-xs text-gray-700"
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}