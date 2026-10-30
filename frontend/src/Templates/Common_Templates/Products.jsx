function Products({ sectionTitle, products }) {
    return (
        <div className="w-full py-16 px-6 bg-white">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">{sectionTitle}</h2>
                    <span className="text-sm font-medium text-orange-600 hover:underline cursor-pointer">View All &rarr;</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {products.map((product, index) => (
                        <div key={index} className="group border border-gray-200 rounded-2xl p-4 shadow-xs bg-white space-y-4 hover:shadow-md transition">
                            <div className="h-48 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 font-medium overflow-hidden">
                                {product.image ? (
                                    <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-300" />
                                ) : (
                                    <span>Product Image</span>
                                )}
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                                <p className="text-xs text-gray-500">{product.category}</p>
                            </div>
                            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                <span className="text-lg font-bold text-gray-900">{product.price}</span>
                                <button className="rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-orange-600 transition">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Products;