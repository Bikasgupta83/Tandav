//Editor/ProductsPanel.jsx
//   Step 1 - choose the grid (2 / 3 / 4 columns)
//   Step 2 - section text + the product cards (image, name, category, price)

import { PRODUCTS_DEFAULTS } from "./sectionsConfig";
import {
    StepHeader, OptionCard, CustomizeCard, GroupTitle, TextField, ImageInput,
    ItemCard, AddButton, ResetButton,
} from "./panelControls";

const MAX_PRODUCTS = 12;

const COLUMN_CHOICES = [
    { value: 2, label: "2 Columns", desc: "Large cards", tone: "from-orange-300 to-amber-100" },
    { value: 3, label: "3 Columns", desc: "Balanced", tone: "from-sky-300 to-indigo-100" },
    { value: 4, label: "4 Columns", desc: "Compact", tone: "from-emerald-300 to-lime-100" },
];

function Sketch({ cols }) {
    return (
        <div className="flex h-full flex-col gap-1 px-2.5 pt-3">
            <span className="mx-auto block h-1.5 w-10 rounded-full bg-gray-600/50" />
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                {Array.from({ length: cols * 2 }).map((_, i) => (
                    <span key={i} className="block h-3.5 rounded-sm bg-gray-600/30" />
                ))}
            </div>
        </div>
    );
}

function ProductsPanel({ cfg, setCfg }) {
    const set = (patch) => setCfg((prev) => ({ ...prev, ...patch }));
    const updateItem = (i, patch) => set({ items: cfg.items.map((p, idx) => (idx === i ? { ...p, ...patch } : p)) });

    return (
        <div className="space-y-5 animate-fadeIn">
            <section>
                <StepHeader n={1} title="Choose a grid" />
                <div className="grid grid-cols-3 gap-2">
                    {COLUMN_CHOICES.map((c) => (
                        <OptionCard key={c.value} selected={cfg.columns === c.value} onSelect={() => set({ columns: c.value })} tone={c.tone} label={c.label} desc={c.desc}>
                            <Sketch cols={c.value} />
                        </OptionCard>
                    ))}
                </div>
            </section>

            <CustomizeCard label="Products" visible={cfg.visible} onVisibleChange={(v) => set({ visible: v })}>
                <div className="space-y-3">
                    <GroupTitle>Text</GroupTitle>
                    <TextField label="Section title" value={cfg.sectionTitle} onChange={(v) => set({ sectionTitle: v })} />
                    <TextField label="Subtitle" value={cfg.subtitle} onChange={(v) => set({ subtitle: v })} />
                </div>

                <div className="space-y-3">
                    <GroupTitle>Product cards ({cfg.items.length})</GroupTitle>
                    {cfg.items.map((product, i) => (
                        <ItemCard key={i} title={`Product ${i + 1}`} onRemove={() => set({ items: cfg.items.filter((_, idx) => idx !== i) })}>
                            <ImageInput value={product.image} onChange={(v) => updateItem(i, { image: v })} placeholder="Image URL" />
                            <TextField value={product.name} onChange={(v) => updateItem(i, { name: v })} placeholder="Product name" />
                            <div className="flex gap-2">
                                <div className="w-2/3"><TextField value={product.category} onChange={(v) => updateItem(i, { category: v })} placeholder="Category" /></div>
                                <div className="w-1/3"><TextField value={product.price} onChange={(v) => updateItem(i, { price: v })} placeholder="₹499" /></div>
                            </div>
                        </ItemCard>
                    ))}
                    {cfg.items.length < MAX_PRODUCTS && (
                        <AddButton onClick={() => set({ items: [...cfg.items, { name: "New product", category: "Category", price: "₹0", image: "" }] })}>
                            + Add product
                        </AddButton>
                    )}
                </div>

                <ResetButton onClick={() => setCfg({ ...PRODUCTS_DEFAULTS })}>Reset products to defaults</ResetButton>
            </CustomizeCard>
        </div>
    );
}

export default ProductsPanel;