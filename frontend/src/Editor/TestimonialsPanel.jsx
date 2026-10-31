//Editor/TestimonialsPanel.jsx
//   Step 1 - choose the layout (review cards / large quotes)
//   Step 2 - heading + reviews (customer name, role, review text, star rating)

import { TESTIMONIALS_DEFAULTS, RATING_OPTIONS } from "./sectionsConfig";
import {
    StepHeader, OptionCard, CustomizeCard, GroupTitle, TextField, TextArea, SelectField,
    ItemCard, AddButton, ResetButton,
} from "./panelControls";

const MAX_REVIEWS = 9;

const LAYOUTS = [
    { value: "cards", label: "Review cards", desc: "Grid of cards", tone: "from-amber-300 to-orange-100" },
    { value: "quotes", label: "Large quotes", desc: "One per row", tone: "from-sky-300 to-indigo-100" },
];

function Sketch({ layout }) {
    if (layout === "quotes") {
        return (
            <div className="flex h-full flex-col items-center gap-1.5 pt-4">
                {[0, 1].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <span className="block h-1 w-8 rounded-full bg-amber-500/80" />
                        <span className="block h-1 w-16 rounded-full bg-gray-600/40" />
                    </div>
                ))}
            </div>
        );
    }
    return (
        <div className="flex h-full items-start gap-1.5 px-3 pt-4">
            {[0, 1, 2].map((i) => (
                <div key={i} className="flex h-10 flex-1 flex-col gap-1 rounded-md bg-white/70 p-1.5 shadow-sm">
                    <span className="block h-1 w-5 rounded-full bg-amber-500/80" />
                    <span className="block h-1 w-full rounded-full bg-gray-600/30" />
                    <span className="block h-1 w-3/4 rounded-full bg-gray-600/30" />
                </div>
            ))}
        </div>
    );
}

function TestimonialsPanel({ cfg, setCfg }) {
    const set = (patch) => setCfg((prev) => ({ ...prev, ...patch }));
    const updateItem = (i, patch) => set({ items: cfg.items.map((r, idx) => (idx === i ? { ...r, ...patch } : r)) });

    return (
        <div className="space-y-5 animate-fadeIn">
            <section>
                <StepHeader n={1} title="Choose a layout" />
                <div className="grid grid-cols-2 gap-2.5">
                    {LAYOUTS.map((l) => (
                        <OptionCard key={l.value} selected={cfg.layout === l.value} onSelect={() => set({ layout: l.value })} tone={l.tone} label={l.label} desc={l.desc}>
                            <Sketch layout={l.value} />
                        </OptionCard>
                    ))}
                </div>
            </section>

            <CustomizeCard label="Testimonials" visible={cfg.visible} onVisibleChange={(v) => set({ visible: v })}>
                <div className="space-y-3">
                    <GroupTitle>Text</GroupTitle>
                    <TextField label="Heading" value={cfg.heading} onChange={(v) => set({ heading: v })} />
                    <TextField label="Subtitle" value={cfg.subtitle} onChange={(v) => set({ subtitle: v })} />
                </div>

                <div className="space-y-3">
                    <GroupTitle>Reviews ({cfg.items.length})</GroupTitle>
                    {cfg.items.map((review, i) => (
                        <ItemCard key={i} title={`Review ${i + 1}`} onRemove={() => set({ items: cfg.items.filter((_, idx) => idx !== i) })}>
                            <div className="flex gap-2">
                                <div className="w-1/2"><TextField value={review.name} onChange={(v) => updateItem(i, { name: v })} placeholder="Customer name" /></div>
                                <div className="w-1/2"><TextField value={review.role} onChange={(v) => updateItem(i, { role: v })} placeholder="Role (optional)" /></div>
                            </div>
                            <TextArea rows={3} value={review.review} onChange={(v) => updateItem(i, { review: v })} />
                            <SelectField numeric value={review.rating} onChange={(v) => updateItem(i, { rating: v })} options={RATING_OPTIONS} />
                        </ItemCard>
                    ))}
                    {cfg.items.length < MAX_REVIEWS && (
                        <AddButton onClick={() => set({ items: [...cfg.items, { name: "New customer", role: "", review: "Write the review here.", rating: 5 }] })}>
                            + Add review
                        </AddButton>
                    )}
                </div>

                <ResetButton onClick={() => setCfg({ ...TESTIMONIALS_DEFAULTS })}>Reset testimonials to defaults</ResetButton>
            </CustomizeCard>
        </div>
    );
}

export default TestimonialsPanel;