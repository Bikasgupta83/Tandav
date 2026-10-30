function Centered({ title, subtitle, buttonText }) {
    return (
        <div className="w-full py-16 px-6 text-center bg-gradient-to-b from-orange-50 to-white border-b border-gray-200">
            <div className="max-w-3xl mx-auto space-y-4">
                <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-orange-100 text-orange-700">
                    Featured Collection
                </span>
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                    {title}
                </h1>
                <p className="text-base text-gray-600 sm:text-lg max-w-2xl mx-auto">
                    {subtitle}
                </p>
                <div className="pt-2">
                    <button className="rounded-xl bg-orange-600 px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-orange-700 transition">
                        {buttonText}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Centered;