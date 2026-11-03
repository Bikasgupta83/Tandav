import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
const columns = [{"key": "name", "label": "Product"}, {"key": "sku", "label": "SKU"}, {"key": "category", "label": "Category"}, {"key": "price", "label": "Price"}, {"key": "stock", "label": "Stock"}, {"key": "status", "label": "Status"}];
const initialItems = [{"name": "Wireless Headphones", "sku": "WH-001", "category": "Electronics", "price": "₹2,499", "stock": "42", "status": "Active"}, {"name": "Smart Watch", "sku": "SW-002", "category": "Electronics", "price": "₹3,999", "stock": "18", "status": "Active"}, {"name": "Bluetooth Speaker", "sku": "BS-003", "category": "Accessories", "price": "₹1,499", "stock": "0", "status": "Out of stock"}, {"name": "Mechanical Keyboard", "sku": "MK-004", "category": "Accessories", "price": "₹1,899", "stock": "25", "status": "Active"}];
export default function Products() {
  return <ResourcePage title="Products" description="Manage the products available in your online store." singular="Product" initialItems={initialItems} columns={columns} addLabel={"Add product"} />;
}
