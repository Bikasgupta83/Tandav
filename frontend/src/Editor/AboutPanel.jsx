//Editor/AboutPanel.jsx
//   Step 1 - choose the layout (image left / image right / centered)
//   Step 2 - heading, description, image

import { ABOUT_DEFAULTS } from "./sectionsConfig";
import { StepHeader, OptionCard, CustomizeCard, GroupTitle, TextField, TextArea, ImageInput, ResetButton } from "./panelControls";

const LAYOUTS = [
    { value: "image-left", label: "Image left", desc: "Text on the right", tone: "from-orange-300 to-amber-100" },
    { value: "image-right", label: "Image right", desc: "Text on the left", tone: "from-sky-300 to-indigo-100" },
    { value: "centered", label: "Centered", desc: "Stacked & centered", tone: "from-emerald-300 to-lime-100" },
];

function Sketch({ layout }) {
    const line = "bg-gray-600/50";
    const faint = "bg-gray-600/30";
    const box = "bg-gray-600/30";

    const lines = (align = "items-start") => (
        <div className={`flex flex-1 flex-col gap-1 ${align}`}>
            <span className={`block h-1.5 w-10 rounded-full ${line}`} />
            <span className={`block h-1 w-12 rounded-full ${faint}`} />
            <span className={`block h-1 w-9 rounded-full ${faint}`} />
        </div>
    );

    if (layout === "centered") {
        return (
            <div className="flex h-full flex-col items-center gap-1.5 px-3 pt-3">
                <span className={`block h-7 w-full rounded-md ${box}`} />
                {lines("items-center")}
            </div>
        );
    }
    return (
        <div className="flex h-full items-start gap-2 px-3 pt-4">
            {layout === "image-left" && <span className={`block h-10 w-1/2 rounded-md ${box}`} />}
            {lines()}
            {layout === "image-right" && <span className={`block h-10 w-1/2 rounded-md ${box}`} />}
        </div>
    );
}

function AboutPanel({ cfg, setCfg }) {
    const set = (patch) => setCfg((prev) => ({ ...prev, ...patch }));

    return (
        <div className="space-y-5 animate-fadeIn">
            <section>
                <StepHeader n={1} title="Choose a layout" />
                <div className="grid grid-cols-3 gap-2">
                    {LAYOUTS.map((l) => (
                        <OptionCard key={l.value} selected={cfg.layout === l.value} onSelect={() => set({ layout: l.value })} tone={l.tone} label={l.label} desc={l.desc}>
                            <Sketch layout={l.value} />
                        </OptionCard>
                    ))}
                </div>
            </section>

            <CustomizeCard label="About" visible={cfg.visible} onVisibleChange={(v) => set({ visible: v })}>
                <div className="space-y-3">
                    <GroupTitle>Text</GroupTitle>
                    <TextField label="Heading" value={cfg.heading} onChange={(v) => set({ heading: v })} />
                    <TextArea label="Description" rows={6} value={cfg.description} onChange={(v) => set({ description: v })} />
                </div>
                <div className="space-y-3">
                    <GroupTitle>Media</GroupTitle>
                    <ImageInput label="Image URL" value={cfg.image} onChange={(v) => set({ image: v })} />
                    <p className="text-[10px] text-gray-400">Leave empty to show a placeholder.</p>
                </div>
                <ResetButton onClick={() => setCfg({ ...ABOUT_DEFAULTS })}>Reset about to defaults</ResetButton>
            </CustomizeCard>
        </div>
    );
}

export default AboutPanel;