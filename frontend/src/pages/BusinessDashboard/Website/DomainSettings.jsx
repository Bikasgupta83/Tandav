import FormPage from "../../../components/BusinessDashboard/FormPage";
const fields = [{"name": "domain", "label": "Domain name", "type": "text", "required": true, "placeholder": "Enter domain name"}, {"name": "provider", "label": "Domain provider", "type": "text", "required": false, "placeholder": "Enter domain provider"}];
export default function DomainSettings() {
  return <FormPage title="Connect Domain" description="Connect a custom domain to your Tandav website." fields={fields} submitLabel="Save domain" backTo="/dashboard/website/domain" onSubmit={values => console.log("Connect Domain demo submission:", values)} />;
}
