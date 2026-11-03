import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
const columns = [{"key": "name", "label": "Name"}, {"key": "email", "label": "Email"}, {"key": "role", "label": "Role"}, {"key": "status", "label": "Status"}];
const initialItems = [{"name": "Bikas Gupta", "email": "owner@example.com", "role": "Owner", "status": "Active"}, {"name": "Priya Sharma", "email": "priya@example.com", "role": "Manager", "status": "Active"}, {"name": "Rahul Verma", "email": "rahul@example.com", "role": "Editor", "status": "Invited"}];
export default function TeamManagement() {
  return <ResourcePage title="Team Management" description="Manage team members and their store access." singular="Team member" initialItems={initialItems} columns={columns} addLabel={"Invite member"} />;
}
