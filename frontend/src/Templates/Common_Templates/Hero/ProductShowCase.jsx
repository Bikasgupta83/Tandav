//Common_Templates/Hero/ProductShowCase.jsx
//
// Optional: pass productImg (from your assets) to replace the placeholder icon.

import { HiCube, HiShieldCheck, HiStar, HiTruck } from "react-icons/hi";

function ProductShowCase({ title, subtitle, buttonText, productImg }) {
    return (
        <section className="@container relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
            <div className="mx-auto max-w-5xl px-6 py-14 text-center @xl:py-20">
                <h1 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-gray-900 @xl:text-5xl">
                    {title}
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600 @xl:text-lg">{subtitle}</p>

                {/* Product stage */}
                <div className="relative mx-auto mt-12 flex max-w-md items-center justify-center">
                    <div className="absolute h-72 w-72 rounded-full bg-orange-200/60 blur-3xl" />

                    <div className="relative flex h-64 w-64 items-center justify-center rounded-[2.5rem] border border-white bg-white shadow-2xl ring-1 ring-gray-100 @xl:h-72 @xl:w-72">
                        {productImg ? (
                            <img src={productImg} alt="Featured product" className="h-full w-full rounded-[2.5rem] object-cover" />
                        ) : (
                            <HiCube className="h-28 w-28 text-orange-500" />
                        )}
                    </div>

                    {/* Floating chips */}
                    <div className="absolute -left-2 top-6 hidden items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-lg @xl:flex @3xl:-left-24">
                        <HiStar className="h-4 w-4 text-amber-400" /> 4.9 rating
                    </div>
                    <div className="absolute -right-2 top-1/2 hidden items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-lg @xl:flex @3xl:-right-28">
                        <HiTruck className="h-4 w-4 text-orange-500" /> Free shipping
                    </div>
                    <div className="absolute -bottom-3 left-6 hidden items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-gray-700 shadow-lg @xl:flex @3xl:-left-16">
                        <HiShieldCheck className="h-4 w-4 text-emerald-500" /> 2-year warranty
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center gap-3 @md:flex-row @md:justify-center">
                    <button className="rounded-full bg-orange-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition hover:bg-orange-700 cursor-pointer">
                        {buttonText}
                    </button>
                    <span className="text-sm text-gray-500">
                        From <span className="text-lg font-bold text-gray-900">₹1,499</span>
                    </span>
                </div>
            </div>
        </section>
    );
}

export default ProductShowCase;