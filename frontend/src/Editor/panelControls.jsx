//Editor/panelControls.jsx
//
// Shared building blocks for the Products / About / Testimonials / Footer panels,
// so every tab looks and behaves like the Hero and Navbar tabs.

export const inputCls =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-orange-500 focus:outline-none";

export function StepHeader({ n, title }) {
    return (
        <div className="mb-2.5 flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">{n}</span>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">{title}</h3>
        </div>
    );
}

// Visual option card: low-opacity tinted background + wireframe (children) + highlighted name
export function OptionCard({ selected, onSelect, tone, label, desc, children }) {
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            className={`group relative h-24 overflow-hidden rounded-xl border text-left transition cursor-pointer ${
                selected ? "border-orange-500 shadow-md ring-2 ring-orange-500/40" : "border-gray-200 hover:border-gray-400"
            }`}
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${tone} transition-opacity ${selected ? "opacity-60" : "opacity-30 group-hover:opacity-45"}`} />
            <div className="absolute inset-0">{children}</div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/95 to-transparent px-2.5 pb-2 pt-5">
                <p className={`truncate text-xs font-bold ${selected ? "text-orange-600" : "text-gray-700"}`}>{label}</p>
                {desc && <p className="truncate text-[10px] text-gray-500">{desc}</p>}
            </div>

            {selected && (
                <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[11px] font-bold text-white shadow">✓</span>
            )}
        </button>
    );
}

export function Toggle({ label, hint, checked, onChange, highlight = false }) {
    return (
        <div className={`flex items-center justify-between rounded-lg border p-3 ${highlight ? "border-orange-200 bg-orange-50" : "border-gray-200 bg-gray-50"}`}>
            <div className="pr-3">
                <span className={`block text-xs font-semibold ${highlight ? "text-orange-900" : "text-gray-800"}`}>{label}</span>
                {hint && <span className={`text-[11px] ${highlight ? "text-orange-700" : "text-gray-500"}`}>{hint}</span>}
            </div>
            <label className="relative inline-flex shrink-0 items-center cursor-pointer">
                <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
                <div className="h-5 w-9 rounded-full bg-gray-300 transition peer-checked:bg-orange-600 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white" />
            </label>
        </div>
    );
}

// The orange "2 Customize [Name]" card. Includes the show/hide switch for the whole section.
export function CustomizeCard({ label, visible, onVisibleChange, children }) {
    return (
        <section className="rounded-xl border border-orange-200 bg-white shadow-xs">
            <div className="flex items-center justify-between rounded-t-xl border-b border-orange-100 bg-orange-50 px-4 py-3">
                <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">2</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">Customize</h3>
                </div>
                <span className="rounded-full bg-orange-600 px-2.5 py-0.5 text-[11px] font-bold text-white">{label}</span>
            </div>
            <div className="space-y-5 p-4">
                <Toggle highlight label="Show this section" hint="Turn off to hide it from the page" checked={visible} onChange={onVisibleChange} />
                {children}
            </div>
        </section>
    );
}

export function GroupTitle({ children }) {
    return <p className="border-b border-gray-100 pb-1 text-[10px] font-bold uppercase tracking-widest text-orange-600">{children}</p>;
}

export function Label({ children }) {
    return <label className="mb-1.5 block text-xs font-semibold text-gray-600">{children}</label>;
}

export function TextField({ label, value, onChange, placeholder }) {
    return (
        <div>
            {label && <Label>{label}</Label>}
            <input type="text" value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputCls} />
        </div>
    );
}

export function TextArea({ label, value, onChange, rows = 3 }) {
    return (
        <div>
            {label && <Label>{label}</Label>}
            <textarea rows={rows} value={value || ""} onChange={(e) => onChange(e.target.value)} className={inputCls} />
        </div>
    );
}

export function SelectField({ label, value, onChange, options, numeric = false }) {
    return (
        <div>
            {label && <Label>{label}</Label>}
            <select
                value={value}
                onChange={(e) => onChange(numeric ? Number(e.target.value) : e.target.value)}
                className={inputCls}
            >
                {options.map((o) => (
                    <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
                ))}
            </select>
        </div>
    );
}

export function ImageInput({ label, value, onChange, placeholder }) {
    return (
        <div>
            {label && <Label>{label}</Label>}
            <div className="flex items-center gap-2">
                <input type="text" value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder || "https://..."} className={inputCls} />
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
        </div>
    );
}

// One editable list entry (product, review, link ...)
export function ItemCard({ title, onRemove, children }) {
    return (
        <div className="space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-2.5">
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-orange-600">{title}</span>
                <button type="button" onClick={onRemove} className="text-[11px] font-semibold text-gray-400 hover:text-red-600 cursor-pointer">
                    Remove
                </button>
            </div>
            {children}
        </div>
    );
}

export function AddButton({ onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="w-full rounded-lg border border-orange-200 bg-orange-50 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-100 cursor-pointer"
        >
            {children}
        </button>
    );
}

export function ResetButton({ onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="text-[11px] font-semibold text-gray-400 underline-offset-2 hover:text-red-600 hover:underline cursor-pointer"
        >
            {children}
        </button>
    );
}