//Common_Templates/Hero/Banner.jsx

import { HiArrowRight, HiSparkles } from "react-icons/hi";

function Banner({ title, subtitle, buttonText }) {
    return (
        <section className="@container relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-200/60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-amber-200/50 blur-3xl" />

            <div className="relative mx-auto max-w-5xl px-6 py-16 @xl:py-24">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white/80 px-3 py-1 text-xs font-semibold text-orange-600 shadow-xs">
                    <HiSparkles className="h-3.5 w-3.5" /> New · Multi-tenant storefronts
                </span>

                <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-gray-900 @xl:text-5xl @4xl:text-6xl">
                    {title}
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 @xl:text-lg">
                    {subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button className="group inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition hover:bg-orange-700 cursor-pointer">
                        {buttonText}
                        <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <button className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-600 cursor-pointer">
                        Learn more
                    </button>
                </div>

                <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-orange-100 pt-6">
                    {[
                        ["2k+", "Stores"],
                        ["99.9%", "Uptime"],
                        ["24/7", "Support"],
                    ].map(([value, label]) => (
                        <div key={label}>
                            <dt className="text-xl font-bold text-gray-900 @xl:text-2xl">{value}</dt>
                            <dd className="text-xs text-gray-500">{label}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

export default Banner;