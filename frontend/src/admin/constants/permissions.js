
import {
    Users,
    Store,
    PanelsTopLeft,
    Package,
    CreditCard,
    Activity,
} from "lucide-react";

export const permissionGroups = [
    {
        title: "User Management",
        description: "Control platform user accounts.",
        icon: Users,
        permissions: [
            "View Users",
            "Create Users",
            "Edit Users",
            "Delete Users",
        ],
    },
    {
        title: "Store Management",
        description: "Manage customer storefronts.",
        icon: Store,
        permissions: [
            "View Stores",
            "Edit Stores",
            "Suspend Stores",
        ],
    },
    {
        title: "Template Management",
        description: "Control website templates.",
        icon: PanelsTopLeft,
        permissions: [
            "View Templates",
            "Create Templates",
            "Edit Templates",
            "Delete Templates",
        ],
    },
    {
        title: "Product Management",
        description: "Manage products across the platform.",
        icon: Package,
        permissions: [
            "View Products",
            "Create Products",
            "Edit Products",
            "Delete Products",
        ],
    },
    {
        title: "Finance Management",
        description: "Control payments and subscriptions.",
        icon: CreditCard,
        permissions: [
            "View Payments",
            "Manage Payments",
            "View Subscriptions",
            "Manage Subscriptions",
        ],
    },
    {
        title: "System Management",
        description: "Manage platform-level operations.",
        icon: Activity,
        permissions: [
            "View Activity Logs",
            "Manage Coupons",
            "Manage Notifications",
            "Manage Support",
        ],
    },
];

export const allPermissions = permissionGroups.flatMap(
    (group) => group.permissions
);
