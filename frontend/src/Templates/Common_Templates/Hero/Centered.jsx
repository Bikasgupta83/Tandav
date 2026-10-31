//Common_Templates/Hero/Centered.jsx

import { HiArrowRight, HiCheckCircle } from "react-icons/hi";

function Centered({ title, subtitle, buttonText }) {
    return (
        <section className="@container relative overflow-hidden bg-white">
            {/* soft grid background */}
            <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgb(0 0 0 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(0 0 0 / 0.04) 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                    maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
                    WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
                }}
            />

            <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-16 text-center @xl:py-28">
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600 ring-1 ring-orange-200">
                    Trusted by growing brands
                </span>

                <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 @xl:text-5xl @4xl:text-6xl">
                    {title}
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-600 @xl:text-lg">
                    {subtitle}
                </p>

                <div className="mt-8 flex flex-col items-center gap-3 @md:flex-row">
                    <button className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 cursor-pointer">
                        {buttonText}
                        <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button className="rounded-full px-6 py-3 text-sm font-semibold text-gray-700 transition hover:text-orange-600 cursor-pointer">
                        Book a demo
                    </button>
                </div>

                <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
                    {["No credit card", "Free 14-day trial", "Cancel anytime"].map((item) => (
                        <li key={item} className="inline-flex items-center gap-1.5">
                            <HiCheckCircle className="h-4 w-4 text-emerald-500" /> {item}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Centered;