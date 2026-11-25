const TIMES_FONT = { fontFamily: '"Times New Roman", Times, serif' };


// component to render a single canvas element item
export function CanvasElementItem({
  element,
  sectionId,
  onDeleteElement,
  onUpdateElement,
  onDragStartElement,
}) {
  if (!element) return null;

  const x = element.x ?? element.props?.x ?? 40;
  const y = element.y ?? element.props?.y ?? 90;
  const content = typeof element.content === "string" ? element.content : "";
  const placeholderText =
    element.placeholder ||
    (element.type === "heading"
      ? "Enter the heading"
      : element.type === "paragraph"
        ? "Enter paragraph text..."
        : `Enter ${element.name || element.type || "text"}...`);

  const isEmpty = content.trim().length === 0;

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        onDragStartElement?.(e, sectionId || element.sectionId || "hero", element.id);
      }}
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "absolute",
        left: `${x}px`,
        top: `${y}px`,
      }}
      className={`group z-20 w-52 min-h-12 rounded-md border border-dashed border-amber-500/70 bg-white/30 px-3 py-2 transition-opacity cursor-grab active:cursor-grabbing ${
        isEmpty ? "opacity-60" : "opacity-85"
      } hover:border-amber-500 hover:bg-white/45`}
    >
      <button
        type="button"
        draggable={false}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onDeleteElement?.(sectionId || element.sectionId || "hero", element.id);
        }}
        title="Delete element"
        aria-label="Delete element"
        className="absolute -top-2.5 -right-2.5 z-30 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-500/25 text-[11px] font-bold text-red-900/80 backdrop-blur-[1px] transition hover:bg-red-500/45"
      >
        ×
      </button>

      <input
        type="text"
        value={content}
        placeholder={placeholderText}
        style={TIMES_FONT}
        onMouseDown={(e) => e.stopPropagation()}
        onChange={(e) =>
          onUpdateElement?.(sectionId || element.sectionId || "hero", element.id, {
            content: e.target.value,
            isPlaceholder: e.target.value.trim().length === 0,
          })
        }
        className="w-full bg-transparent text-xs text-gray-800 placeholder:text-gray-600/75 focus:outline-none"
      />
    </div>
  );
}

export default CanvasElementItem;