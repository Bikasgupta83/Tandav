import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
const columns = [{"key": "name", "label": "Page name"}, {"key": "url", "label": "URL"}, {"key": "status", "label": "Status"}, {"key": "updated", "label": "Updated"}];
const initialItems = [{"name": "Home", "url": "/", "status": "Published", "updated": "Today"}, {"name": "About Us", "url": "/about", "status": "Published", "updated": "Yesterday"}, {"name": "Contact", "url": "/contact", "status": "Draft", "updated": "2 days ago"}, {"name": "FAQs", "url": "/faqs", "status": "Published", "updated": "3 days ago"}];
export default function Pages() {
  return <ResourcePage title="Website Pages" description="Create and organize the pages visitors see on your website." singular="Page" initialItems={initialItems} columns={columns} addLabel={"Create page"} />;
}
