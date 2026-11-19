
import { useLocation, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    User,
    Mail,
    ShieldCheck,
    Calendar,
    CheckCircle,
    XCircle,
} from "lucide-react";

const SubAdminDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const admin = location.state?.adminToView;

    // Handle missing admin data
    if (!admin) {
        return (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
                <h2 className="text-lg font-semibold text-gray-900">
                    Admin details unavailable
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                    Please return to the Sub Admin list and select an admin.
                </p>

                <button
                    onClick={() => navigate("/admin/sub-admins")}
                    className="mt-5 px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                >
                    Back to Sub Admins
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <button
                        onClick={() => navigate("/admin/sub-admins")}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600 mb-3"
                    >
                        <ArrowLeft size={17} />
                        Back to Sub Admins
                    </button>

                    <h1 className="text-2xl font-bold text-gray-900">
                        Sub Admin Details
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        View account information and assigned permissions.
                    </p>
                </div>

                <button
                    onClick={() =>
                        navigate(`/admin/sub-admins/edit/${admin.id}`, {
                            state: { adminToEdit: admin },
                        })
                    }
                    className="px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                >
                    Edit Admin
                </button>

            </div>

            {/* Profile Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">

                <div className="flex flex-wrap items-center gap-4">

                    <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                        <User size={30} />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                            {admin.name}
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            {admin.role}
                        </p>
                    </div>

                    <div className="sm:ml-auto">
                        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                            admin.status === "Active"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-700"
                        }`}>
                            {admin.status === "Active"
                                ? <CheckCircle size={14} />
                                : <XCircle size={14} />
                            }

                            {admin.status}
                        </span>
                    </div>

                </div>

            </div>

            {/* Account Information */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">

                <h2 className="font-semibold text-gray-900 mb-5">
                    Account Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="flex items-start gap-3">
                        <Mail className="text-gray-400 mt-1" size={19} />

                        <div>
                            <p className="text-xs text-gray-500">
                                Email Address
                            </p>

                            <p className="text-sm font-medium text-gray-900 mt-1">
                                {admin.email}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <ShieldCheck className="text-gray-400 mt-1" size={19} />

                        <div>
                            <p className="text-xs text-gray-500">
                                Assigned Role
                            </p>

                            <p className="text-sm font-medium text-gray-900 mt-1">
                                {admin.role}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Calendar className="text-gray-400 mt-1" size={19} />

                        <div>
                            <p className="text-xs text-gray-500">
                                Created At
                            </p>

                            <p className="text-sm font-medium text-gray-900 mt-1">
                                {admin.createdAt || "Not available"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <User className="text-gray-400 mt-1" size={19} />

                        <div>
                            <p className="text-xs text-gray-500">
                                Account Status
                            </p>

                            <p className="text-sm font-medium text-gray-900 mt-1">
                                {admin.status}
                            </p>
                        </div>
                    </div>

                </div>

            </div>

            {/* Permissions */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">

                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Assigned Permissions
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Permissions granted to this Sub Admin.
                        </p>
                    </div>

                    <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs font-medium">
                        {admin.permissions?.length || 0} Permissions
                    </span>
                </div>

                <div className="flex flex-wrap gap-2">

                    {admin.permissions?.length > 0 ? (
                        admin.permissions.map((permission) => (
                            <span
                                key={permission}
                                className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-700"
                            >
                                {permission}
                            </span>
                        ))
                    ) : (
                        <p className="text-sm text-gray-500">
                            No permissions assigned.
                        </p>
                    )}

                </div>

            </div>

        </div>
    );
};

export default SubAdminDetails;
