import { HERO_DEFAULTS, HERO_VARIANTS, FIELD_DEFS } from "./heroConfig";

const inputCls = "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-orange-500 focus:outline-none";


function Sketch({ layout, dark }) {
    const line = dark ? "bg-white/80" : "bg-gray-600/50";
    const faint = dark ? "bg-white/45" : "bg-gray-500/30";
    const btn = dark ? "bg-white/90" : "bg-orange-500";
    const box = dark ? "bg-white/35" : "bg-gray-500/25";

    const textBlock = (align = "items-start") => (
        <div className={`flex flex-col gap-1 ${align}`}>
            <span className={`block h-1.5 w-16 rounded-full ${line}`} />
            <span className={`block h-1 w-20 rounded-full ${faint}`} />
            <span className={`block h-1 w-12 rounded-full ${faint}`} />
            <span className={`mt-1 block h-2 w-8 rounded-full ${btn}`} />
        </div>
    );

    if (layout === "center") {
        return <div className="flex h-full items-start justify-center pt-4">{textBlock("items-center")}</div>;
    }
    if (layout === "split") {
        return (
            <div className="flex h-full items-start gap-3 px-3 pt-4">
                {textBlock()}
                <span className={`mt-0.5 block h-9 flex-1 rounded-md ${box}`} />
            </div>
        );
    }
    if (layout === "cards") {
        return (
            <div className="flex h-full items-start gap-3 px-3 pt-4">
                {textBlock()}
                <div className="flex flex-1 gap-1">
                    {[0, 1, 2].map((i) => (
                        <span key={i} className={`block h-10 flex-1 rounded-sm ${box}`} />
                    ))}
                </div>
            </div>
        );
    }
    // "left"
    return <div className="flex h-full items-start px-3 pt-4">{textBlock()}</div>;
}

function VariantCard({ variant, selected, onSelect }) {
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            className={`group relative h-28 overflow-hidden rounded-xl border text-left transition cursor-pointer ${
                selected
                    ? "border-orange-500 ring-2 ring-orange-500/40 shadow-md"
                    : "border-gray-200 hover:border-gray-400"
            }`}
        >
            <div
                className={`absolute inset-0 bg-gradient-to-br ${variant.tone} transition-opacity ${
                    selected ? "opacity-60" : "opacity-30 group-hover:opacity-45"
                }`}
            />
            <div className="absolute inset-0">
                <Sketch layout={variant.layout} dark={variant.dark} />
            </div>

            {/* name + description on a white fade */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/95 to-transparent px-2.5 pb-2 pt-6">
                <p className={`text-xs font-bold ${selected ? "text-orange-600" : "text-gray-700"}`}>{variant.label}</p>
                <p className="truncate text-[10px] text-gray-500">{variant.desc}</p>
            </div>

            {selected && (
                <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[11px] font-bold text-white shadow">
                    ✓
                </span>
            )}
        </button>
    );
}

// ---------- inputs ----------
function ImageInput({ value, onChange, placeholder }) {
    return (
        <div className="flex items-center gap-2">
            <input
                type="text"
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder || "https://..."}
                className={inputCls}
            />
            {value && (
                <img
                    key={value}
                    src={value}
                    alt=""
                    onError={(e) => (e.currentTarget.style.display = "none")}
                    className="h-8 w-8 shrink-0 rounded-md border border-gray-200 object-cover"
                />
            )}
        </div>
    );
}

function PlacesEditor({ value = [], onChange }) {
    const MAX = 8;
    const updateAt = (index, patch) => onChange(value.map((p, i) => (i === index ? { ...p, ...patch } : p)));

    return (
        <div className="space-y-2.5">
            {value.map((place, index) => (
                <div key={index} className="space-y-1.5 rounded-lg border border-gray-200 bg-gray-50 p-2.5">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-orange-600">Card {index + 1}</span>
                        <button
                            type="button"
                            onClick={() => onChange(value.filter((_, i) => i !== index))}
                            className="text-[11px] font-semibold text-gray-400 hover:text-red-600 cursor-pointer"
                        >
                            Remove
                        </button>
                    </div>
                    <input className={inputCls} placeholder="Tag (e.g. Mountain in Japan)" value={place.tag || ""} onChange={(e) => updateAt(index, { tag: e.target.value })} />
                    <input className={inputCls} placeholder="Card title" value={place.title || ""} onChange={(e) => updateAt(index, { title: e.target.value })} />
                    <input className={inputCls} placeholder="Short description" value={place.description || ""} onChange={(e) => updateAt(index, { description: e.target.value })} />
                    <ImageInput value={place.image} onChange={(v) => updateAt(index, { image: v })} placeholder="Image URL" />
                </div>
            ))}

            {value.length < MAX && (
                <button
                    type="button"
                    onClick={() => onChange([...value, { tag: "New tag", title: "Card title", description: "Short description", image: "" }])}
                    className="w-full rounded-lg border border-orange-200 bg-orange-50 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-100 cursor-pointer"
                >
                    + Add card
                </button>
            )}
        </div>
    );
}

function Field({ name, hero, update }) {
    const def = FIELD_DEFS[name];
    if (!def) return null;
    const value = hero[name];

    return (
        <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-600">{def.label}</label>

            {def.type === "text" && (
                <input type="text" className={inputCls} value={value || ""} placeholder={def.placeholder} onChange={(e) => update({ [name]: e.target.value })} />
            )}
            {def.type === "textarea" && (
                <textarea rows={def.rows || 2} className={inputCls} value={value || ""} onChange={(e) => update({ [name]: e.target.value })} />
            )}
            {def.type === "image" && <ImageInput value={value} onChange={(v) => update({ [name]: v })} />}
            {def.type === "places" && <PlacesEditor value={value} onChange={(v) => update({ [name]: v })} />}

            {def.hint && <p className="mt-1 text-[10px] text-gray-400">{def.hint}</p>}
        </div>
    );
}

// ---------- the panel ----------
function HeroPanel({ hero, setHero }) {
    const update = (patch) => setHero((prev) => ({ ...prev, ...patch }));
    const selected = HERO_VARIANTS.find((v) => v.id === hero.variant) || HERO_VARIANTS[0];

    // group the selected variant's fields: Text -> Media -> Cards
    const groups = ["Text", "Media", "Cards"]
        .map((group) => ({
            group,
            fields: selected.fields.filter((f) => FIELD_DEFS[f]?.group === group),
        }))
        .filter((g) => g.fields.length > 0);

    return (
        <div className="space-y-5 animate-fadeIn">
            {/* STEP 1 */}
            <section>
                <div className="mb-2.5 flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">1</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">Choose a layout</h3>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                    {HERO_VARIANTS.map((variant) => (
                        <VariantCard
                            key={variant.id}
                            variant={variant}
                            selected={variant.id === selected.id}
                            onSelect={() => update({ variant: variant.id })}
                        />
                    ))}
                </div>
            </section>

            {/* STEP 2 */}
            <section className="rounded-xl border border-orange-200 bg-white shadow-xs">
                <div className="flex items-center justify-between rounded-t-xl border-b border-orange-100 bg-orange-50 px-4 py-3">
                    <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">2</span>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">Customize</h3>
                    </div>
                    <span className="rounded-full bg-orange-600 px-2.5 py-0.5 text-[11px] font-bold text-white">{selected.label}</span>
                </div>

                <div className="space-y-5 p-4">
                    {groups.map(({ group, fields }) => (
                        <div key={group} className="space-y-3">
                            <p className="border-b border-gray-100 pb-1 text-[10px] font-bold uppercase tracking-widest text-orange-600">{group}</p>
                            {fields.map((name) => (
                                <Field key={name} name={name} hero={hero} update={update} />
                            ))}
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={() => setHero({ ...HERO_DEFAULTS, variant: hero.variant })}
                        className="text-[11px] font-semibold text-gray-400 underline-offset-2 hover:text-red-600 hover:underline cursor-pointer"
                    >
                        Reset content to defaults
                    </button>
                </div>
            </section>
        </div>
    );
}

export default HeroPanel;