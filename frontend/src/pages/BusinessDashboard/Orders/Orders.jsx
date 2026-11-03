import ResourcePage from "../../../components/BusinessDashboard/ResourcePage";
const columns = [{"key": "order", "label": "Order"}, {"key": "customer", "label": "Customer"}, {"key": "date", "label": "Date"}, {"key": "total", "label": "Total"}, {"key": "payment", "label": "Payment"}, {"key": "status", "label": "Status"}];
const initialItems = [{"order": "#ORD-1024", "customer": "Rahul Sharma", "date": "03 Nov 2026", "total": "₹2,499", "payment": "Paid", "status": "Completed"}, {"order": "#ORD-1023", "customer": "Priya Patel", "date": "02 Nov 2026", "total": "₹3,999", "payment": "Pending", "status": "Pending"}, {"order": "#ORD-1022", "customer": "Amit Kumar", "date": "02 Nov 2026", "total": "₹1,499", "payment": "Paid", "status": "Processing"}];
export default function Orders() {
  return <ResourcePage title="Orders" description="Track, review, and manage customer orders." singular="Order" initialItems={initialItems} columns={columns} addLabel={"Create order"} />;
}
