import { useMemo, useState } from "react";
import { Search, Plus, MoreHorizontal, Pencil, Trash2, Download } from "lucide-react";
import ConfirmModal from "./ConfirmModal";

export default function ResourcePage({ title, description, singular = "Item", initialItems = [], columns = [], onAdd, addLabel, emptyMessage }) {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [removeIndex, setRemoveIndex] = useState(null);
  const filtered = useMemo(() => items.filter(item => Object.values(item).join(" ").toLowerCase().includes(query.toLowerCase())), [items, query]);
  const remove = () => { setItems(current => current.filter((_, i) => i !== removeIndex)); setRemoveIndex(null); };
  return <div className="space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="text-2xl font-bold text-gray-900">{title}</h2><p className="mt-1 text-sm text-gray-500">{description}</p></div><div className="flex flex-wrap gap-2"><button onClick={() => alert("Demo export: connect this action to your export service.")} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"><Download size={16}/> Export</button><button onClick={onAdd || (()=>alert(`Connect the ${singular.toLowerCase()} form here.`))} className="inline-flex items-center gap-2 rounded-xl bg-[#FF7200] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E66500]"><Plus size={17}/>{addLabel || `Add ${singular}`}</button></div></div>
    <div className="rounded-2xl border border-gray-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-semibold text-gray-900">{title} list</p><p className="mt-1 text-xs text-gray-500">{filtered.length} records shown · demo data</p></div><label className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2"><Search size={16} className="text-gray-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Search ${title.toLowerCase()}...`} className="w-full bg-transparent text-sm outline-none sm:w-56"/></label></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left"><thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500"><tr>{columns.map(col=><th key={col.key} className="px-5 py-4 font-semibold">{col.label}</th>)}<th className="px-5 py-4 font-semibold">Actions</th></tr></thead><tbody>{filtered.map((item, index)=><tr key={item.id || index} className="border-t border-gray-100 text-sm hover:bg-gray-50/70">{columns.map(col=><td key={col.key} className="px-5 py-4 text-gray-600">{col.render ? col.render(item[col.key], item) : item[col.key]}</td>)}<td className="px-5 py-4"><div className="flex items-center gap-2"><button title="Edit (demo)" onClick={()=>alert("Connect this row to its edit form.")} className="rounded-lg p-2 text-gray-400 hover:bg-orange-50 hover:text-[#FF7200]"><Pencil size={16}/></button><button title="Delete" onClick={()=>setRemoveIndex(index)} className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={16}/></button><button title="More" className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"><MoreHorizontal size={16}/></button></div></td></tr>)}</tbody></table></div>
      {filtered.length===0 && <p className="p-10 text-center text-sm text-gray-400">{emptyMessage || "No matching records found."}</p>}
    </div>
    <ConfirmModal open={removeIndex!==null} title={`Delete ${singular.toLowerCase()}?`} message="This only removes the item from this local demo view. It does not affect your backend." confirmText="Delete" danger onCancel={()=>setRemoveIndex(null)} onConfirm={remove}/>
  </div>;
}
