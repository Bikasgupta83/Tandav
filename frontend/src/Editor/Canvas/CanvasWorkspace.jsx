import { useRef, useState } from "react";
import { createDroppedElement } from "../elementConfig";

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
  }

  return fallbackSectionId;
}

export default function CanvasWorkspace({
  viewport,
  config,
  activeSection,
  setActiveSection,
  setSelectedElement,
  setIsPropertiesOpen,
  onAddElement,
  user,
  children,
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const previewContainerRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = "copy";
    }
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);

    const raw = e.dataTransfer?.getData("application/tandav-component");
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw);
      const targetRect =
        previewContainerRef.current?.getBoundingClientRect() ||
        e.currentTarget.getBoundingClientRect();

      const x = Math.max(0, Math.round(e.clientX - targetRect.left));
      const y = Math.max(0, Math.round(e.clientY - targetRect.top));

      const targetSectionId = detectSectionAtPoint(
        e.clientX,
        e.clientY,
        activeSection || "hero",
      );

      const baseElement = createDroppedElement(parsed);
      const isImage = (baseElement.type || parsed.type) === "image";

      const newElement = {
        ...baseElement,
        name: "",
        alt: isImage ? (baseElement.alt ?? "") : (baseElement.alt ?? ""),
        x,
        y,
        sectionId: targetSectionId,
        props: {
          ...(baseElement.props || {}),
          x,
          y,
          sectionId: targetSectionId,
        },
      };

      onAddElement?.(newElement);
      setActiveSection?.(targetSectionId);
      setSelectedElement?.(newElement.id);
      setIsPropertiesOpen?.(true);
    } catch (err) {
      console.error("Failed to parse dropped component:", err);
    }
  };

  return (
    <main
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="relative flex h-full flex-1 flex-col overflow-hidden bg-gray-200"
    >
      <div className="flex flex-1 items-start justify-center overflow-auto p-8 [scrollbar-width:thin]">
        <div
          ref={previewContainerRef}
          className={`my-auto overflow-hidden rounded-lg bg-white shadow-2xl transition-all duration-300 ${
            isDragOver ? "ring-2 ring-orange-500 ring-offset-2" : ""
          } ${
            viewport === "mobile"
              ? "w-[380px]"
              : viewport === "tablet"
                ? "w-[768px]"
                : viewport === "laptop"
                  ? "w-[1024px]"
                  : "w-full max-w-7xl"
          }`}
        >
          {children}
        </div>
      </div>
    </main>
  );
}