import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
const columns = [{"key": "metric", "label": "Metric"}, {"key": "value", "label": "Value"}, {"key": "change", "label": "Change"}, {"key": "period", "label": "Period"}];
const initialItems = [{"metric": "Visitors", "value": "8,540", "change": "+12.4%", "period": "Last 30 days"}, {"metric": "Orders", "value": "248", "change": "+8.2%", "period": "Last 30 days"}, {"metric": "Conversion rate", "value": "3.8%", "change": "+0.8%", "period": "Last 30 days"}, {"metric": "Revenue", "value": "₹1,24,500", "change": "+12.5%", "period": "Last 30 days"}];
export default function Analytics() {
  return <ResourcePage title="Analytics" description="Understand your store traffic and sales performance." singular="Report" initialItems={initialItems} columns={columns} addLabel={"Export report"} />;
}
