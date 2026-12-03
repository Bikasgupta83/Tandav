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
    <div
      ref={canvasRef}
      onClick={() => onSelectElement?.(null)}
      className="relative min-h-full w-full"
    >
      {children}

      {elements.map((el, index) => {
        const isImage = el.type === "image";
        const isVideo = el.type === "video";
        const isMedia = isImage || isVideo;
        const isSquareBox = el.type === "box";
        const isSelected = selectedElement === el.id;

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
              className={`group z-20 inline-flex items-center justify-center rounded-md cursor-grab active:cursor-grabbing transition ${
                hasMedia ? "p-1" : "min-h-14 min-w-28 bg-white/35 border border-dashed border-gray-400/80"
              } ${
                isSelected
                  ? "border border-dashed border-orange-500 bg-white/25 ring-2 ring-orange-400/25"
                  : "hover:border hover:border-dashed hover:border-orange-400"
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
                className={`absolute -top-2.5 -right-2.5 z-30 h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-500/25 text-[11px] font-bold text-red-900/80 backdrop-blur-[1px] transition hover:bg-red-500/45 ${
                  isSelected ? "flex" : "hidden group-hover:flex"
                }`}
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

        const customStyle = {
          ...TIMES_FONT,
          color: el.color || el.props?.color || undefined,
          fontSize: el.fontSize || el.props?.fontSize || undefined,
          fontWeight: el.fontWeight || el.props?.fontWeight || undefined,
        };

        return (
          <div
            key={el.id}
            style={positionStyle}
            onPointerDown={(e) => startPointerDrag(e, el.id, x, y)}
            onClick={(e) => {
              e.stopPropagation();
              onSelectElement?.(el.id);
            }}
            className={`group z-20 inline-flex items-center rounded-md px-2 py-1 cursor-grab active:cursor-grabbing transition-[background-color,box-shadow,opacity] duration-200 ease-out ${
              isSelected
                ? `min-w-52 border border-dashed border-orange-500/80 bg-orange-50/30 px-3 py-1.5 shadow-sm ring-2 ring-orange-400/20 ${
                    faded ? "opacity-75" : "opacity-95"
                  }`
                : "border border-transparent bg-transparent opacity-100 shadow-none ring-0 hover:border-amber-400/60 hover:bg-white/25"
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
              className={`absolute -top-2.5 -right-2.5 z-30 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-500/25 text-[11px] font-bold text-red-900/80 backdrop-blur-[1px] transition-all duration-200 ease-out hover:scale-105 hover:bg-red-500/45 ${
                isSelected
                  ? "pointer-events-auto scale-100 opacity-100"
                  : "pointer-events-none scale-75 opacity-0 group-hover:pointer-events-auto group-hover:scale-100 group-hover:opacity-100"
              }`}
            >
              ×
            </button>

            <input
              type="text"
              value={rawContent}
              placeholder={placeholderText}
              style={customStyle}
              size={Math.max(10, rawContent.length + 1)}
              onPointerDown={(e) => e.stopPropagation()}
              onChange={(e) => {
                const nextText = e.target.value;
                onUpdateElement?.(el.id, {
                  content: nextText,
                  isPlaceholder: nextText.trim().length === 0,
                  props: {
                    ...(el.props || {}),
                    text: nextText,
                  },
                });
              }}
              className={`w-auto min-w-[8ch] bg-transparent text-left placeholder:text-gray-600/75 focus:outline-none transition-colors duration-200 ease-out ${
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