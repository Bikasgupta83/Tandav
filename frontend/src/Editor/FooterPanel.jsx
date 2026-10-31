//Editor/FooterPanel.jsx
//   Step 1 - choose a color style
//   Step 2 - brand (logo + description), quick links, social media, background, copyright

import { FOOTER_DEFAULTS, FOOTER_BG_OPTIONS, SOCIAL_PLATFORMS } from "./sectionsConfig";
import {
    StepHeader, OptionCard, CustomizeCard, GroupTitle, TextField, TextArea, SelectField, ImageInput,
    Toggle, Label, ItemCard, AddButton, ResetButton, inputCls,
} from "./panelControls";

const MAX_LINKS = 8;
const MAX_SOCIALS = 6;

// the wireframe draws a real footer strip in the preset's color
const PRESETS = [
    { id: "light", label: "Light", desc: "Soft gray", backgroundColor: "gray", strip: "bg-gray-200", dark: false, tone: "from-gray-300 to-gray-100" },
    { id: "dark", label: "Dark", desc: "Black", backgroundColor: "black", strip: "bg-neutral-900", dark: true, tone: "from-neutral-500 to-neutral-300" },
    { id: "brand", label: "Brand", desc: "Orange", backgroundColor: "orange", strip: "bg-orange-600", dark: true, tone: "from-orange-300 to-amber-100" },
    { id: "indigo", label: "Indigo", desc: "Deep blue", backgroundColor: "indigo", strip: "bg-indigo-700", dark: true, tone: "from-indigo-300 to-sky-100" },
];

function Sketch({ strip, dark }) {
    const line = dark ? "bg-white/70" : "bg-gray-600/50";
    const faint = dark ? "bg-white/40" : "bg-gray-600/30";
    return (
        <div className={`absolute inset-x-3 bottom-8 top-3 rounded-md ${strip} shadow-sm`}>
            <div className="flex gap-3 p-2">
                <div className="flex flex-[1.4] flex-col gap-1">
                    <span className={`block h-1.5 w-8 rounded-full ${line}`} />
                    <span className={`block h-1 w-12 rounded-full ${faint}`} />
                </div>
                {[0, 1].map((i) => (
                    <div key={i} className="flex flex-1 flex-col gap-1">
                        <span className={`block h-1 w-6 rounded-full ${line}`} />
                        <span className={`block h-1 w-5 rounded-full ${faint}`} />
                        <span className={`block h-1 w-6 rounded-full ${faint}`} />
                    </div>
                ))}
            </div>
        </div>
    );
}

function FooterPanel({ cfg, setCfg }) {
    const set = (patch) => setCfg((prev) => ({ ...prev, ...patch }));
    const updateLink = (i, patch) => set({ links: cfg.links.map((l, idx) => (idx === i ? { ...l, ...patch } : l)) });
    const updateSocial = (i, patch) => set({ socials: cfg.socials.map((s, idx) => (idx === i ? { ...s, ...patch } : s)) });

    const activePreset = PRESETS.find((p) => p.backgroundColor === cfg.backgroundColor);
    const currentBg = FOOTER_BG_OPTIONS.find((o) => o.value === cfg.backgroundColor);

    return (
        <div className="space-y-5 animate-fadeIn">
            <section>
                <StepHeader n={1} title="Choose a style" />
                <div className="grid grid-cols-2 gap-2.5">
                    {PRESETS.map((p) => (
                        <OptionCard key={p.id} selected={activePreset?.id === p.id} onSelect={() => set({ backgroundColor: p.backgroundColor })} tone={p.tone} label={p.label} desc={p.desc}>
                            <Sketch strip={p.strip} dark={p.dark} />
                        </OptionCard>
                    ))}
                </div>
            </section>

            <CustomizeCard label="Footer" visible={cfg.visible} onVisibleChange={(v) => set({ visible: v })}>
                {/* Brand */}
                <div className="space-y-3">
                    <GroupTitle>Brand</GroupTitle>
                    <Toggle label="Use the navbar logo" hint="Same logo name and image as the navbar" checked={cfg.useNavbarLogo} onChange={(v) => set({ useNavbarLogo: v })} />
                    {!cfg.useNavbarLogo && (
                        <>
                            <TextField label="Logo name" value={cfg.logoName} onChange={(v) => set({ logoName: v })} />
                            <ImageInput label="Logo image URL" value={cfg.logoImg} onChange={(v) => set({ logoImg: v })} />
                        </>
                    )}
                    <TextArea label="Description" rows={3} value={cfg.description} onChange={(v) => set({ description: v })} />
                </div>

                {/* Links */}
                <div className="space-y-3">
                    <GroupTitle>Quick links ({cfg.links.length})</GroupTitle>
                    {cfg.links.map((link, i) => (
                        <ItemCard key={i} title={`Link ${i + 1}`} onRemove={() => set({ links: cfg.links.filter((_, idx) => idx !== i) })}>
                            <div className="flex gap-2">
                                <div className="w-1/2"><TextField value={link.name} onChange={(v) => updateLink(i, { name: v })} placeholder="Name" /></div>
                                <div className="w-1/2"><TextField value={link.href} onChange={(v) => updateLink(i, { href: v })} placeholder="/route" /></div>
                            </div>
                        </ItemCard>
                    ))}
                    {cfg.links.length < MAX_LINKS && (
                        <AddButton onClick={() => set({ links: [...cfg.links, { name: "New link", href: "/" }] })}>+ Add link</AddButton>
                    )}
                </div>

                {/* Social */}
                <div className="space-y-3">
                    <GroupTitle>Social media ({cfg.socials.length})</GroupTitle>
                    {cfg.socials.map((social, i) => (
                        <ItemCard key={i} title={`Profile ${i + 1}`} onRemove={() => set({ socials: cfg.socials.filter((_, idx) => idx !== i) })}>
                            <SelectField value={social.platform} onChange={(v) => updateSocial(i, { platform: v })} options={SOCIAL_PLATFORMS} />
                            <TextField value={social.url} onChange={(v) => updateSocial(i, { url: v })} placeholder="https://..." />
                        </ItemCard>
                    ))}
                    {cfg.socials.length < MAX_SOCIALS && (
                        <AddButton onClick={() => set({ socials: [...cfg.socials, { platform: "linkedin", url: "https://" }] })}>+ Add social profile</AddButton>
                    )}
                </div>

                {/* Appearance */}
                <div className="space-y-3">
                    <GroupTitle>Appearance</GroupTitle>
                    <div>
                        <Label>Background color</Label>
                        <div className="flex items-center gap-2.5">
                            <span className={`h-6 w-6 shrink-0 rounded-md ${currentBg?.swatch || "bg-gray-200"}`} />
                            <select value={cfg.backgroundColor} onChange={(e) => set({ backgroundColor: e.target.value })} className={inputCls}>
                                {FOOTER_BG_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                ))}
                            </select>
                        </div>
                        <p className="mt-1 text-[10px] text-gray-400">Text color adjusts automatically so it stays readable.</p>
                    </div>
                    <TextField label="Copyright text" value={cfg.copyright} onChange={(v) => set({ copyright: v })} />
                </div>

                <ResetButton onClick={() => setCfg({ ...FOOTER_DEFAULTS })}>Reset footer to defaults</ResetButton>
            </CustomizeCard>
        </div>
    );
}

export default FooterPanel;