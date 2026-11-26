const ELEMENT_DEFAULTS = {
  Heading: {
    type: "heading",
    placeholder: "Enter the heading",
    content: "",
    props: { tag: "h2", align: "left" },
  },
  Paragraph: {
    type: "paragraph",
    placeholder: "Enter paragraph text...",
    content: "",
    props: { align: "left" },
  },
  Button: {
    type: "button",
    placeholder: "Enter button label",
    content: "",
    props: { href: "#", variant: "primary" },
  },
};

export function createDroppedElement(item) {
  const name = typeof item === "string" ? item : item?.name;
  const preset = ELEMENT_DEFAULTS[name] || {
    type: (name || "element").toLowerCase().replace(/\s+/g, "-"),
    placeholder: `Enter ${name || "element"} content...`,
    content: "",
    props: {},
  };

  return {
    id: `el_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name || "Element",
    type: preset.type,
    content: preset.content,
    placeholder: preset.placeholder,
    isPlaceholder: true,
    props: { ...preset.props },
  };
}

export function isElementPlaceholder(el) {
  return Boolean(el?.isPlaceholder) && !(el?.content && el.content.trim().length > 0);
}