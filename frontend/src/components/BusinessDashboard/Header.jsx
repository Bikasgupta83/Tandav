import { Bell, Menu, Search, ChevronDown } from "lucide-react";

export default function Header({ onMenu }) {
  let user = {};
  try { user = JSON.parse(localStorage.getItem("user") || "{}"); } catch {}
  const name = user.name || user.fullName || "Business Owner";
  return <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
    <div className="flex items-center gap-3">
      <button onClick={onMenu} className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"><Menu size={22}/></button>
      <div><h1 className="text-lg font-bold text-gray-900 sm:text-xl">Business Dashboard</h1><p className="hidden text-xs text-gray-500 sm:block">Manage your business in one place.</p></div>
    </div>
    <div className="flex items-center gap-2 sm:gap-4">
      <label className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 md:flex"><Search size={17} className="text-gray-400"/><input placeholder="Search..." className="w-36 bg-transparent text-sm outline-none lg:w-48"/></label>
      <button aria-label="Notifications" className="relative rounded-xl border border-gray-200 p-2.5 text-gray-600 hover:bg-orange-50 hover:text-[#FF7200]"><Bell size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FF7200] ring-2 ring-white"/></button>
      <div className="flex items-center gap-2 border-l border-gray-200 pl-3 sm:gap-3 sm:pl-4">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-orange-100 font-bold text-[#FF7200]">{name.charAt(0).toUpperCase()}</div>
        <div className="hidden sm:block"><p className="max-w-32 truncate text-sm font-semibold text-gray-900">{name}</p><p className="text-xs text-gray-500">Owner</p></div>
        <ChevronDown size={15} className="hidden text-gray-400 sm:block"/>
      </div>
    </div>
  </header>;
}
