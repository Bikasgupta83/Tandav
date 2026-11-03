import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
const columns = [{"key": "domain", "label": "Domain"}, {"key": "type", "label": "Type"}, {"key": "status", "label": "Status"}, {"key": "renewal", "label": "Renewal"}];
const initialItems = [{"domain": "mybusiness.tandav.com", "type": "Tandav subdomain", "status": "Connected", "renewal": "Included"}];
export default function Domain() {
  return <ResourcePage title="Domains" description="Manage your custom domain and connection status." singular="Domain" initialItems={initialItems} columns={columns} addLabel={"Connect domain"} />;
}
