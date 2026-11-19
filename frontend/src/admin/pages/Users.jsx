
import { useMemo, useState } from "react";
import {
    Users as UsersIcon,
    UserCheck,
    UserX,
    Ban,
    Search,
    Filter,
    MoreVertical,
    Eye,
    Pencil,
    ShieldBan,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Store,
} from "lucide-react";

const initialUsers = [
    {
        id: 1,
        name: "Rahul Sharma",
        username: "rahulsharma",
        email: "rahul@gmail.com",
        stores: 2,
        status: "Active",
        joinedAt: "12 Nov 2026",
    },
    {
        id: 2,
        name: "Priya Patel",
        username: "priyapatel",
        email: "priya@gmail.com",
        stores: 1,
        status: "Active",
        joinedAt: "10 Nov 2026",
    },
    {
        id: 3,
        name: "Amit Verma",
        username: "amitverma",
        email: "amit@gmail.com",
        stores: 0,
        status: "Inactive",
        joinedAt: "08 Nov 2026",
    },
    {
        id: 4,
        name: "Sneha Joshi",
        username: "snehajoshi",
        email: "sneha@gmail.com",
        stores: 3,
        status: "Active",
        joinedAt: "05 Nov 2026",
    },
    {
        id: 5,
        name: "Karan Mehta",
        username: "karanmehta",
        email: "karan@gmail.com",
        stores: 1,
        status: "Suspended",
        joinedAt: "02 Nov 2026",
    },
    {
        id: 6,
        name: "Neha Singh",
        username: "nehasingh",
        email: "neha@gmail.com",
        stores: 0,
        status: "Inactive",
        joinedAt: "28 Oct 2026",
    },
    {
        id: 7,
        name: "Vikram Desai",
        username: "vikramdesai",
        email: "vikram@gmail.com",
        stores: 2,
        status: "Active",
        joinedAt: "25 Oct 2026",
    },
    {
        id: 8,
        name: "Anjali Rao",
        username: "anjalirao",
        email: "anjali@gmail.com",
        stores: 1,
        status: "Active",
        joinedAt: "20 Oct 2026",
    },
];

const Users = () => {
    const [users, setUsers] = useState(initialUsers);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [openMenu, setOpenMenu] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const usersPerPage = 5;

    // Summary calculations
    const totalUsers = users.length;

    const activeUsers = users.filter(
        (user) => user.status === "Active"
    ).length;

    const inactiveUsers = users.filter(
        (user) => user.status === "Inactive"
    ).length;

    const suspendedUsers = users.filter(
        (user) => user.status === "Suspended"
    ).length;

    // Search and filtering
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const searchValue = search.toLowerCase();

            const matchesSearch =
                user.name.toLowerCase().includes(searchValue) ||
                user.email.toLowerCase().includes(searchValue) ||
                user.username.toLowerCase().includes(searchValue);

            const matchesStatus =
                statusFilter === "All" ||
                user.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [users, search, statusFilter]);

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    const startIndex = (currentPage - 1) * usersPerPage;

    const currentUsers = filteredUsers.slice(
        startIndex,
        startIndex + usersPerPage
    );

    // Update user status
    const handleStatusChange = (id, newStatus) => {
        setUsers((prevUsers) =>
            prevUsers.map((user) =>
                user.id === id
                    ? { ...user, status: newStatus }
                    : user
            )
        );

        setOpenMenu(null);
    };

    // Delete user
    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        setUsers((prevUsers) =>
            prevUsers.filter((user) => user.id !== id)
        );

        setOpenMenu(null);
    };

    // Reset pagination when filters change
    const handleSearchChange = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleFilterChange = (value) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "Active":
                return "bg-green-50 text-green-700";

            case "Inactive":
                return "bg-gray-100 text-gray-600";

            case "Suspended":
                return "bg-red-50 text-red-700";

            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    return (
        <div className="space-y-7">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    User Management
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Manage and monitor all registered Tandav users.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <SummaryCard
                    title="Total Users"
                    value={totalUsers}
                    icon={UsersIcon}
                    iconStyle="bg-orange-50 text-orange-600"
                />

                <SummaryCard
                    title="Active Users"
                    value={activeUsers}
                    icon={UserCheck}
                    iconStyle="bg-green-50 text-green-600"
                />

                <SummaryCard
                    title="Inactive Users"
                    value={inactiveUsers}
                    icon={UserX}
                    iconStyle="bg-gray-100 text-gray-600"
                />

                <SummaryCard
                    title="Suspended Users"
                    value={suspendedUsers}
                    icon={Ban}
                    iconStyle="bg-red-50 text-red-600"
                />

            </div>

            {/* User Table */}
            <div className="bg-white border border-gray-200 rounded-2xl">

                {/* Table Header */}
                <div className="p-5 border-b border-gray-100">

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                All Users
                            </h2>

                            <p className="text-xs text-gray-500 mt-1">
                                View and manage registered accounts.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">

                            {/* Search */}
                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) =>
                                        handleSearchChange(e.target.value)
                                    }
                                    placeholder="Search users..."
                                    className="w-full sm:w-64 pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-400"
                                />
                            </div>

                            {/* Status Filter */}
                            <div className="relative">
                                <Filter
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                                />

                                <select
                                    value={statusFilter}
                                    onChange={(e) =>
                                        handleFilterChange(e.target.value)
                                    }
                                    className="w-full sm:w-40 pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-400 bg-white"
                                >
                                    <option value="All">All Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Suspended">Suspended</option>
                                </select>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Table */}
                <div className="overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                                    USER
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                                    USERNAME
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                                    STORES
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                                    JOINED DATE
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold text-gray-500">
                                    STATUS
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold text-gray-500 text-right">
                                    ACTIONS
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {currentUsers.length > 0 ? (
                                currentUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="hover:bg-gray-50/70"
                                    >

                                        <td className="px-5 py-4">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">
                                                    {user.name}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="text-sm text-gray-600">
                                                @{user.username}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Store size={15} className="text-gray-400" />
                                                {user.stores}
                                            </div>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-600">
                                            {user.joinedAt}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(user.status)}`}>
                                                {user.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4 text-right relative">

                                            <button
                                                onClick={() =>
                                                    setOpenMenu(
                                                        openMenu === user.id
                                                            ? null
                                                            : user.id
                                                    )
                                                }
                                                className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                                            >
                                                <MoreVertical size={18} />
                                            </button>

                                            {openMenu === user.id && (
                                                <div className="absolute right-10 top-12 z-20 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-2">

                                                    <button
                                                        onClick={() => {
                                                            alert(`View details of ${user.name}`);
                                                            setOpenMenu(null);
                                                        }}
                                                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                                                    >
                                                        <Eye size={16} />
                                                        View Details
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            alert(`Edit ${user.name}`);
                                                            setOpenMenu(null);
                                                        }}
                                                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                                                    >
                                                        <Pencil size={16} />
                                                        Edit User
                                                    </button>

                                                    {user.status !== "Suspended" ? (
                                                        <button
                                                            onClick={() =>
                                                                handleStatusChange(
                                                                    user.id,
                                                                    "Suspended"
                                                                )
                                                            }
                                                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                                        >
                                                            <ShieldBan size={16} />
                                                            Suspend User
                                                        </button>
                                                    ) : (
                                                        <button
                                                            onClick={() =>
                                                                handleStatusChange(
                                                                    user.id,
                                                                    "Active"
                                                                )
                                                            }
                                                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-green-600 hover:bg-green-50"
                                                        >
                                                            <UserCheck size={16} />
                                                            Reactivate User
                                                        </button>
                                                    )}

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(user.id)
                                                        }
                                                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                                    >
                                                        <Trash2 size={16} />
                                                        Delete User
                                                    </button>

                                                </div>
                                            )}

                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-5 py-12 text-center"
                                    >
                                        <UsersIcon
                                            size={35}
                                            className="mx-auto text-gray-300 mb-3"
                                        />

                                        <p className="text-sm font-medium text-gray-700">
                                            No users found
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            Try changing your search or filters.
                                        </p>
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 border-t border-gray-100">

                    <p className="text-xs text-gray-500">
                        Showing {filteredUsers.length === 0 ? 0 : startIndex + 1}
                        {" "}to{" "}
                        {Math.min(startIndex + usersPerPage, filteredUsers.length)}
                        {" "}of {filteredUsers.length} users
                    </p>

                    <div className="flex items-center gap-2">

                        <button
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage((prev) => prev - 1)
                            }
                            className="p-2 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
                        >
                            <ChevronLeft size={17} />
                        </button>

                        <span className="text-sm text-gray-600 px-2">
                            Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                        </span>

                        <button
                            disabled={currentPage >= totalPages}
                            onClick={() =>
                                setCurrentPage((prev) => prev + 1)
                            }
                            className="p-2 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
                        >
                            <ChevronRight size={17} />
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

// Reusable Summary Card
const SummaryCard = ({ title, value, icon: Icon, iconStyle }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

                <p className="text-sm font-medium text-gray-500">
                    {title}
                </p>

                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconStyle}`}>
                    <Icon size={20} />
                </div>

            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-4">
                {value.toLocaleString("en-IN")}
            </h2>

        </div>
    );
};

export default Users;
