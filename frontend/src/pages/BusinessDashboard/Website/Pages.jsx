import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
import { apiFetch, API_ORIGIN, getToken } from "../../../utils/api";

const columns = [
  { key: "name", label: "Page name" },
  { key: "url", label: "URL" },
  { key: "status", label: "Status" },
  { key: "updated", label: "Updated" }
];

export default function Pages() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [storeId, setStoreId] = useState(null);
  const [storeData, setStoreData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPages = () => {
    apiFetch("/config")
      .then((res) => {
        const store = res.data;
        if (store) {
          setStoreId(store._id);
          setStoreData(store);
          const navLinks = store?.navbar?.navLinks || [];
          const formattedPages = navLinks.map((link, index) => ({
            id: index,
            name: link.name || "Untitled",
            url: link.href || "/",
            status: "Published",
            updated: store.updatedAt ? new Date(store.updatedAt).toLocaleDateString() : "Today"
          }));
          setItems(formattedPages);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load pages:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPages();
  }, []);

  // Handle deleting a page from MongoDB
  const handleDeletePage = async (item) => {
    if (!storeData) return;
    const currentNavLinks = storeData.navbar?.navLinks || [];
    
    // Filter out the deleted page by index or name
    const updatedNavLinks = currentNavLinks.filter((_, index) => index !== item.id);

    await apiFetch(`/config?storeId=${storeId}`, {
      method: "PUT",
      body: {
        navbar: {
          ...storeData.navbar,
          navLinks: updatedNavLinks
        }
      }
    });

    fetchPages();
  };

  const handleExport = async () => {
    try {
      const token = getToken();
      const response = await fetch(`${API_ORIGIN}/api/config/export?storeId=${storeId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) throw new Error("Export failed");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tandav-pages-export-${storeId}.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (err) {
      console.error("Download error:", err);
      alert("Failed to download JSON data.");
    }
  };

  if (loading) return <div className="p-8 text-center text-xs text-gray-400">Loading pages...</div>;

  return (
    <ResourcePage
      title="Website Pages"
      description="Create and organize the pages visitors see on your website."
      singular="Page"
      initialItems={items}
      columns={columns}
      addLabel="Create page"
      onAdd={() => navigate("/dashboard/website/manage-pages")}
      onEdit={() => storeId && navigate(`/editor/${storeId}`)}
      onDelete={handleDeletePage}
      onExport={handleExport}
    />
  );
}