//Common_Templates/Products.jsx

import { HiShoppingBag } from "react-icons/hi";

// container-query breakpoints so the editor's Mobile / Tablet / Laptop preview works
const GRID = {
    2: "@md:grid-cols-2",
    3: "@md:grid-cols-2 @2xl:grid-cols-3",
    4: "@md:grid-cols-2 @2xl:grid-cols-3 @4xl:grid-cols-4",
};

const TONES = [
    "from-orange-100 to-amber-50",
    "from-sky-100 to-indigo-50",
    "from-rose-100 to-pink-50",
    "from-emerald-100 to-lime-50",
];

function Products({ sectionTitle, subtitle, columns = 3, items = [] }) {
    return (
        <section className="@container bg-white">
            <div className="mx-auto max-w-6xl px-6 py-14 @xl:py-20">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 @xl:text-4xl">{sectionTitle}</h2>
                    {subtitle && <p className="mt-3 text-sm text-gray-600 @xl:text-base">{subtitle}</p>}
                </div>

                {items.length === 0 ? (
                    <p className="mt-10 text-center text-sm text-gray-400">No products yet.</p>
                ) : (
                    <div className={`mt-10 grid grid-cols-1 gap-5 ${GRID[columns] || GRID[3]}`}>
                        {items.map((product, i) => (
                            <article
                                key={i}
                                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative aspect-square overflow-hidden bg-gray-100">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${TONES[i % TONES.length]}`}>
                                            <HiShoppingBag className="h-12 w-12 text-gray-400 transition group-hover:text-orange-500" />
                                        </div>
                                    )}
                                </div>

                                <div className="p-4">
                                    {product.category && (
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-orange-600">{product.category}</p>
                                    )}
                                    <h3 className="mt-1 text-sm font-bold text-gray-900 @xl:text-base">{product.name}</h3>
                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="text-base font-extrabold text-gray-900">{product.price}</span>
                                        <button className="rounded-full bg-gray-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-600 cursor-pointer">
                                            Add to cart
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Products;