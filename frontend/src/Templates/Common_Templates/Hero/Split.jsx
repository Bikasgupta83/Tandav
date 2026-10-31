//Common_Templates/Hero/Split.jsx

import { HiArrowRight, HiTrendingUp } from "react-icons/hi";

function Split({ title, subtitle, buttonText }) {
    const bars = [40, 65, 50, 80, 62, 95, 78];

    return (
        <section className="@container bg-white">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 @2xl:grid-cols-2 @2xl:py-20">
                {/* Text */}
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-orange-600">Grow faster</p>
                    <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 @xl:text-4xl @4xl:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600 @xl:text-base">{subtitle}</p>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <button className="group inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-orange-700 cursor-pointer">
                            {buttonText}
                            <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <button className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 cursor-pointer">
                            View pricing
                        </button>
                    </div>
                </div>

                {/* Visual: mock analytics card */}
                <div className="relative">
                    <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-orange-200 via-amber-100 to-transparent blur-2xl" />
                    <div className="relative rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500">Revenue this week</p>
                                <p className="text-2xl font-bold text-gray-900">₹48,290</p>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                                <HiTrendingUp className="h-3.5 w-3.5" /> +18%
                            </span>
                        </div>

                        <div className="mt-6 flex h-32 items-end gap-2">
                            {bars.map((h, i) => (
                                <div
                                    key={i}
                                    style={{ height: `${h}%` }}
                                    className={`flex-1 rounded-t-md ${i === 5 ? "bg-orange-500" : "bg-orange-100"}`}
                                />
                            ))}
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                            <div className="rounded-lg bg-gray-50 p-3">
                                <p className="text-gray-500">Orders</p>
                                <p className="mt-0.5 text-base font-bold text-gray-900">312</p>
                            </div>
                            <div className="rounded-lg bg-gray-50 p-3">
                                <p className="text-gray-500">Visitors</p>
                                <p className="mt-0.5 text-base font-bold text-gray-900">8,940</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Split;