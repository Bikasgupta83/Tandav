import { permissionGroups } from "../../constants/permissions";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    UserPlus,
    User,
    Mail,
    ShieldCheck,
    Lock,
    Save,
    X,
} from "lucide-react";

const SubAdminForm = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "",
        password: "",
        confirmPassword: "",
        status: "Active",
        permissions: [],
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePermissionChange = (permission) => {
        setFormData((prev) => ({
            ...prev,
            permissions: prev.permissions.includes(permission)
                ? prev.permissions.filter((item) => item !== permission)
                : [...prev.permissions, permission],
        }));
    };

    const handleGroupChange = (group, checked) => {
        const groupPermissions = group.permissions;

        setFormData((prev) => ({
            ...prev,
            permissions: checked
                ? [...new Set([...prev.permissions, ...groupPermissions])]
                : prev.permissions.filter(
                    (permission) => !groupPermissions.includes(permission)
                ),
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!formData.role) {
            newErrors.role = "Please select a role.";
        }

        if (formData.password.length < 8) {
            newErrors.password = "Password must contain at least 8 characters.";
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }

        if (formData.permissions.length === 0) {
            newErrors.permissions = "Select at least one permission.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const newAdmin = {
            id: Date.now(),
            name: formData.name.trim(),
            email: formData.email.trim(),
            role: formData.role,
            permissions: formData.permissions,
            status: formData.status,
            createdAt: new Date().toISOString().split("T")[0],
        };

        navigate("/admin/sub-admins", {
            state: { newAdmin },
        });
    };

    return (
        <div className="space-y-7">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <div>
                    <button
                        onClick={() => navigate("/admin/sub-admins")}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600 mb-3"
                    >
                        <ArrowLeft size={17} />
                        Back to Sub Admins
                    </button>

                    <h1 className="text-2xl font-bold text-gray-900">
                        Create Sub Admin
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Create an administrator account and configure platform access.
                    </p>
                </div>

            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Basic Information */}
                <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                            <User size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Basic Information
                            </h2>

                            <p className="text-xs text-gray-500 mt-1">
                                Enter the administrator's personal details.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name *
                            </label>

                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter full name"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                            />

                            {errors.name && (
                                <p className="text-xs text-red-500 mt-2">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address *
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="admin@tandav.com"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                                />
                            </div>

                            {errors.email && (
                                <p className="text-xs text-red-500 mt-2">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Role */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Administrator Role *
                            </label>

                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 bg-white"
                            >
                                <option value="">Select role</option>
                                <option value="Content Manager">Content Manager</option>
                                <option value="User Manager">User Manager</option>
                                <option value="Finance Manager">Finance Manager</option>
                                <option value="Support Manager">Support Manager</option>
                                <option value="Custom Admin">Custom Admin</option>
                            </select>

                            {errors.role && (
                                <p className="text-xs text-red-500 mt-2">
                                    {errors.role}
                                </p>
                            )}
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Account Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 bg-white"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                    </div>
                </section>

                {/* Password Information */}
                <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                            <Lock size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Account Security
                            </h2>

                            <p className="text-xs text-gray-500 mt-1">
                                Configure login credentials.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password *
                            </label>

                            <input
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Minimum 8 characters"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500"
                            />

                            {errors.password && (
                                <p className="text-xs text-red-500 mt-2">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Confirm Password *
                            </label>

                            <input
                                name="confirmPassword"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter password"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500"
                            />

                            {errors.confirmPassword && (
                                <p className="text-xs text-red-500 mt-2">
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </div>

                    </div>

                    <p className="text-xs text-gray-400 mt-4">
                        Passwords will be securely hashed by the backend when we connect the API.
                    </p>
                </section>

                {/* Permissions */}
                <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">

                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                                <ShieldCheck size={20} />
                            </div>

                            <div>
                                <h2 className="font-semibold text-gray-900">
                                    Access Permissions
                                </h2>

                                <p className="text-xs text-gray-500 mt-1">
                                    Select what this administrator can access.
                                </p>
                            </div>
                        </div>

                        <span className="text-sm font-medium text-orange-600">
                            {formData.permissions.length} Selected
                        </span>

                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                        {permissionGroups.map((group) => {
                            const allSelected = group.permissions.every(
                                (permission) =>
                                    formData.permissions.includes(permission)
                            );

                            return (
                                <div
                                    key={group.title}
                                    className="border border-gray-200 rounded-xl p-4"
                                >

                                    <div className="flex items-center justify-between mb-4">

                                        <h3 className="font-semibold text-sm text-gray-900">
                                            {group.title}
                                        </h3>

                                        <label className="flex items-center gap-2 text-xs text-orange-600 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={allSelected}
                                                onChange={(e) =>
                                                    handleGroupChange(group, e.target.checked)
                                                }
                                                className="accent-orange-600"
                                            />
                                            Select All
                                        </label>

                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                                        {group.permissions.map((permission) => (
                                            <label
                                                key={permission}
                                                className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={formData.permissions.includes(permission)}
                                                    onChange={() =>
                                                        handlePermissionChange(permission)
                                                    }
                                                    className="accent-orange-600"
                                                />

                                                {permission}
                                            </label>
                                        ))}

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                    {errors.permissions && (
                        <p className="text-xs text-red-500 mt-4">
                            {errors.permissions}
                        </p>
                    )}

                </section>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">

                    <button
                        type="button"
                        onClick={() => navigate("/admin/sub-admins")}
                        className="flex items-center justify-center gap-2 px-5 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50"
                    >
                        <X size={17} />
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-medium transition"
                    >
                        <Save size={17} />
                        Create Sub Admin
                    </button>

                </div>

            </form>
        </div>
    );
};

export default SubAdminForm;
