import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
const columns = [{"key": "name", "label": "Website"}, {"key": "domain", "label": "Domain"}, {"key": "status", "label": "Status"}, {"key": "updated", "label": "Last updated"}];
const initialItems = [{"name": "My Business Website", "domain": "mybusiness.tandav.com", "status": "Published", "updated": "Today"}];
export default function WebsiteOverview() {
  return <ResourcePage title="My Website" description="Manage your published storefront and website settings." singular="Website" initialItems={initialItems} columns={columns} addLabel={"Edit website"} />;
}
