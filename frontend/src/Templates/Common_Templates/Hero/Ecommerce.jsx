//Common_Templates/Hero/Ecommerce.jsx

import { HiArrowRight, HiHeart, HiShieldCheck, HiShoppingBag, HiTruck } from "react-icons/hi";

const TILES = [
    { name: "Everyday Tee", price: "₹499", tone: "from-orange-100 to-amber-50", tag: "-30%" },
    { name: "Canvas Tote", price: "₹799", tone: "from-sky-100 to-indigo-50", tag: "New" },
    { name: "Studio Mug", price: "₹349", tone: "from-rose-100 to-pink-50", tag: "" },
    { name: "Notebook Set", price: "₹599", tone: "from-emerald-100 to-lime-50", tag: "Hot" },
];

function Ecommerce({ title, subtitle, buttonText }) {
    return (
        <section className="@container bg-gradient-to-br from-amber-50 via-white to-orange-50">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 @2xl:grid-cols-2 @2xl:py-20">
                {/* Text */}
                <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold text-white">
                        <HiShoppingBag className="h-3.5 w-3.5" /> Season sale · up to 50% off
                    </span>

                    <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 @xl:text-4xl @4xl:text-5xl">
                        {title}
                    </h1>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600 @xl:text-base">{subtitle}</p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button className="group inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition hover:bg-orange-700 cursor-pointer">
                            {buttonText}
                            <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <button className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-600 cursor-pointer">
                            Browse categories
                        </button>
                    </div>

                    <ul className="mt-8 grid grid-cols-1 gap-3 text-xs font-medium text-gray-600 @md:grid-cols-3">
                        <li className="flex items-center gap-2"><HiTruck className="h-4 w-4 text-orange-500" /> Free delivery ₹999+</li>
                        <li className="flex items-center gap-2"><HiShieldCheck className="h-4 w-4 text-orange-500" /> Secure payments</li>
                        <li className="flex items-center gap-2"><HiHeart className="h-4 w-4 text-orange-500" /> Easy returns</li>
                    </ul>
                </div>

                {/* Product tiles */}
                <div className="grid grid-cols-2 gap-3 @xl:gap-4">
                    {TILES.map((tile, i) => (
                        <div
                            key={tile.name}
                            className={`group relative overflow-hidden rounded-2xl border border-white bg-white p-3 shadow-md transition hover:-translate-y-1 hover:shadow-xl ${i % 2 === 1 ? "mt-6" : ""}`}
                        >
                            <div className={`flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br ${tile.tone}`}>
                                <HiShoppingBag className="h-10 w-10 text-gray-400 transition group-hover:scale-110 group-hover:text-orange-500" />
                            </div>
                            {tile.tag && (
                                <span className="absolute left-5 top-5 rounded-full bg-gray-900 px-2 py-0.5 text-[10px] font-bold text-white">
                                    {tile.tag}
                                </span>
                            )}
                            <div className="mt-3 flex items-center justify-between">
                                <p className="truncate text-xs font-semibold text-gray-800">{tile.name}</p>
                                <p className="text-xs font-bold text-orange-600">{tile.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Ecommerce;