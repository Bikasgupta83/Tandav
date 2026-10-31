//Common_Templates/Testimonials.jsx
//
// layout: "cards" (grid of review cards) | "quotes" (large centered quotes)

import { HiStar } from "react-icons/hi";

function Stars({ rating = 5 }) {
    return (
        <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <HiStar key={n} className={`h-4 w-4 ${n <= rating ? "text-amber-400" : "text-gray-300"}`} />
            ))}
        </div>
    );
}

function Avatar({ name }) {
    const initials = (name || "?")
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-sm font-bold text-white">
            {initials}
        </div>
    );
}

function Testimonials({ heading, subtitle, layout = "cards", items = [] }) {
    return (
        <section className="@container bg-white">
            <div className="mx-auto max-w-6xl px-6 py-14 @xl:py-20">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 @xl:text-4xl">{heading}</h2>
                    {subtitle && <p className="mt-3 text-sm text-gray-600 @xl:text-base">{subtitle}</p>}
                </div>

                {items.length === 0 ? (
                    <p className="mt-10 text-center text-sm text-gray-400">No reviews yet.</p>
                ) : layout === "quotes" ? (
                    <div className="mx-auto mt-12 max-w-3xl space-y-10">
                        {items.map((item, i) => (
                            <figure key={i} className="text-center">
                                <div className="flex justify-center"><Stars rating={item.rating} /></div>
                                <blockquote className="mt-4 text-base font-medium leading-relaxed text-gray-800 @xl:text-xl">
                                    “{item.review}”
                                </blockquote>
                                <figcaption className="mt-5 flex items-center justify-center gap-3">
                                    <Avatar name={item.name} />
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-gray-900">{item.name}</p>
                                        {item.role && <p className="text-xs text-gray-500">{item.role}</p>}
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                ) : (
                    <div className="mt-10 grid grid-cols-1 gap-5 @md:grid-cols-2 @3xl:grid-cols-3">
                        {items.map((item, i) => (
                            <figure key={i} className="flex flex-col rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <Stars rating={item.rating} />
                                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-gray-700">“{item.review}”</blockquote>
                                <figcaption className="mt-5 flex items-center gap-3">
                                    <Avatar name={item.name} />
                                    <div>
                                        <p className="text-sm font-bold text-gray-900">{item.name}</p>
                                        {item.role && <p className="text-xs text-gray-500">{item.role}</p>}
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Testimonials;