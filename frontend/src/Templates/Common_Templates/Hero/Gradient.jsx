//Common_Templates/Hero/Gradient.jsx

import { HiArrowRight, HiLightningBolt } from "react-icons/hi";

function Gradient({ title, subtitle, buttonText }) {
    return (
        <section className="@container relative isolate overflow-hidden bg-slate-950">
            {/* abstract blobs */}
            <div className="pointer-events-none absolute -left-24 top-0 -z-10 h-80 w-80 rounded-full bg-orange-500/40 blur-3xl" />
            <div className="pointer-events-none absolute right-0 top-20 -z-10 h-96 w-96 rounded-full bg-fuchsia-600/30 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl" />

            <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-16 text-center @xl:py-28">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-orange-200 backdrop-blur">
                    <HiLightningBolt className="h-3.5 w-3.5" /> Launch in minutes
                </span>

                <h1 className="mt-6 bg-gradient-to-r from-white via-orange-200 to-fuchsia-300 bg-clip-text text-3xl font-extrabold leading-tight tracking-tight text-transparent @xl:text-5xl @4xl:text-6xl">
                    {title}
                </h1>

                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 @xl:text-lg">{subtitle}</p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                    <button className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-900/40 transition hover:brightness-110 cursor-pointer">
                        {buttonText}
                        <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 cursor-pointer">
                        See how it works
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Gradient;