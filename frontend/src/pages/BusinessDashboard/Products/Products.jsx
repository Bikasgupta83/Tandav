import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
import { apiFetch } from "../../../utils/api";

const columns = [
  { key: "name", label: "Product Name" },
  { key: "category", label: "Category" },
  { key: "price", label: "Price" },
  { key: "badge", label: "Badge" }
];

export default function Products() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [storeId, setStoreId] = useState(null);
  const [storeData, setStoreData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProducts = () => {
    apiFetch("/config")
      .then((res) => {
        const store = res.data;
        if (store) {
          setStoreId(store._id);
          setStoreData(store);
          const productList = store?.products?.items || [];
          const formattedProducts = productList.map((prod, index) => ({
            id: index,
            name: prod.name || "Unnamed Product",
            category: prod.category || "General",
            price: prod.price || "₹0",
            badge: prod.badge || ""
          }));
          setItems(formattedProducts);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle deleting a product from MongoDB
  const handleDeleteProduct = async (item) => {
    if (!storeData) return;
    const currentProducts = storeData.products?.items || [];
    const updatedProducts = currentProducts.filter((_, index) => index !== item.id);

    await apiFetch(`/config?storeId=${storeId}`, {
      method: "PUT",
      body: {
        products: {
          ...storeData.products,
          items: updatedProducts
        }
      }
    });

    fetchProducts();
  };

  if (loading) return <div className="p-8 text-center text-xs text-gray-400">Loading products inventory...</div>;

  return (
    <ResourcePage
      title="Products"
      description="Manage items, inventory, and storefront product showcases."
      singular="Product"
      initialItems={items}
      columns={columns}
      addLabel="Add product"
      onAdd={() => navigate("/dashboard/products/add")}
      onEdit={(item) => navigate(`/dashboard/products/edit/${item.id}`)}
      onDelete={handleDeleteProduct}
    />
  );
}