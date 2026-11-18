import { Link } from "react-router-dom";
import { IndianRupee, ShoppingCart, Users, Globe, Plus, ExternalLink, Package } from "lucide-react";
import StatCard from "../../components/BusinessDashboard/StatCard";
import DashboardChart from "../../components/BusinessDashboard/DashboardChart";
import RecentActivity from "../../components/BusinessDashboard/RecentActivity";
import TeamMemberCard from "../../components/BusinessDashboard/TeamMemberCard";
import { useEffect } from "react";

const orders = [
  { id: "#ORD-1024", customer: "Rahul Sharma", product: "Wireless Headphones", amount: "₹2,499", status: "Completed" },
  { id: "#ORD-1023", customer: "Priya Patel", product: "Smart Watch", amount: "₹3,999", status: "Pending" },
  { id: "#ORD-1022", customer: "Amit Kumar", product: "Bluetooth Speaker", amount: "₹1,499", status: "Completed" },
  { id: "#ORD-1021", customer: "Sneha Shah", product: "Keyboard", amount: "₹1,899", status: "Processing" },
];
const activity = [
  { title: "New order received", description: "Order #ORD-1024 was placed.", time: "10 minutes ago" },
  { title: "New customer registered", description: "Rahul Sharma joined your store.", time: "35 minutes ago" },
  { title: "Product added", description: "Wireless Headphones added.", time: "2 hours ago" },
];
const team = [
  { name: "Bikas Gupta", email: "owner@example.com", role: "Owner" },
  { name: "Priya Sharma", email: "priya@example.com", role: "Manager" },
  { name: "Rahul Verma", email: "rahul@example.com", role: "Editor" },
];

export default function Overview({ store }) {

  useEffect(()=>{

  })
  
  // Dynamic live storefront URL matching your PublishModal logic
  const liveUrl = store?.slug ? `${window.location.origin}/s/${store.slug}` : "#";
  
  return <div className="space-y-7">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome back! 👋
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Here’s what’s happening with your business today.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {store?.published && store?.slug ? (
          <a href={liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            <ExternalLink size={16} />
            View Website
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-400 cursor-not-allowed">
            <ExternalLink size={16} />
            Website Unpublished
          </span>
        )}
        <Link to="/dashboard/products/new" className="inline-flex items-center gap-2 rounded-xl bg-[#FF7200] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E66500]">
          <Plus size={17} />
          Add Product
        </Link>
      </div>
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Revenue" value="₹1,24,500" change="+12.5%" note="Compared to last month" icon={IndianRupee} />
      <StatCard title="Total Orders" value="248" change="+8.2%" note="Compared to last month" icon={ShoppingCart} />
      <StatCard title="Total Customers" value="1,240" change="+15.3%" note="Compared to last month" icon={Users} />
      <StatCard title="Website Visitors" value="8,540" change="-2.4%" positive={false} note="Compared to last month" icon={Globe} />
    </div>
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3"><div className="xl:col-span-2"><DashboardChart /></div><section className="rounded-2xl border border-gray-200 bg-white p-5"><h3 className="font-bold text-gray-900">Website status</h3><p className="mt-1 text-xs text-gray-500">Your online storefront</p><div className="mt-5 rounded-xl bg-orange-50 p-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${store?.published ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-800"}`}>{store?.published ? "● Published" : "○ Unpublished"}</span><p className="mt-3 font-bold text-gray-900">{store?.slug ? `${store.slug}.${window.location.host.split('.')[0]}.com` : "No custom slug set"}</p><p className="mt-1 text-xs text-gray-500">{store?.published ? "Your website is live and ready for visitors." : "Publish your store to make it accessible."}</p><Link to="/dashboard/website" className="mt-4 inline-block text-sm font-semibold text-[#FF7200]">Manage website →</Link></div><div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl border border-gray-100 p-3"><p className="text-xs text-gray-500">Page views</p><p className="mt-1 text-xl font-bold">12,450</p></div><div className="rounded-xl border border-gray-100 p-3"><p className="text-xs text-gray-500">Conversion</p><p className="mt-1 text-xl font-bold">3.8%</p></div></div></section></div>
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3"><section className="overflow-hidden rounded-2xl border border-gray-200 bg-white xl:col-span-2"><div className="flex items-center justify-between border-b border-gray-100 p-5"><div><h3 className="font-bold text-gray-900">Recent Orders</h3><p className="mt-1 text-xs text-gray-500">Latest customer orders · sample data</p></div><Link to="/dashboard/orders" className="text-sm font-semibold text-[#FF7200]">View all</Link></div><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead className="bg-gray-50 text-xs uppercase text-gray-500"><tr>{["Order ID", "Customer", "Product", "Amount", "Status"].map(x => <th key={x} className="px-5 py-4">{x}</th>)}</tr></thead><tbody>{orders.map(o => <tr key={o.id} className="border-t border-gray-100 text-sm"><td className="px-5 py-4 font-semibold">{o.id}</td><td className="px-5 py-4 text-gray-600">{o.customer}</td><td className="px-5 py-4 text-gray-600">{o.product}</td><td className="px-5 py-4 font-semibold">{o.amount}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${o.status === "Completed" ? "bg-green-50 text-green-700" : o.status === "Pending" ? "bg-yellow-50 text-yellow-700" : "bg-blue-50 text-blue-700"}`}>{o.status}</span></td></tr>)}</tbody></table></div></section><RecentActivity items={activity} /></div>
    <section className="rounded-2xl border border-gray-200 bg-white p-5"><div className="flex items-center justify-between"><div><h3 className="font-bold text-gray-900">Team Members</h3><p className="mt-1 text-xs text-gray-500">People working on your store</p></div><Link to="/dashboard/team" className="text-sm font-semibold text-[#FF7200]">Manage team</Link></div><div className="mt-4 grid gap-3 md:grid-cols-3">{team.map(m => <TeamMemberCard key={m.email} member={m} />)}</div></section>
    <section className="rounded-2xl bg-[#171717] p-6 text-white sm:flex sm:items-center sm:justify-between"><div><h3 className="text-lg font-bold">Ready to grow your business?</h3><p className="mt-1 text-sm text-gray-300">Add products, publish pages, and reach more customers.</p></div><Link to="/dashboard/products/new" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#FF7200] px-4 py-2.5 text-sm font-semibold hover:bg-[#E66500] sm:mt-0"><Package size={17} /> Add a product</Link></section>
  </div>;
}