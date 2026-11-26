const roles = {
    en: {
        eyebrow: "Access Control",

        title: "Roles",

        description:
            "Manage system roles and their permissions.",

        sectionTitle: "System Roles",

        sectionDescription:
            "View and manage roles assigned to system users.",

        actions: {
            addRole: "Add Role",
            edit: "Edit",
            delete: "Delete",
            cancel: "Cancel",
            close: "Close",
        },

        stats: {
            total: "Total Roles",
            permissions: "Available Permissions",
            groups: "Permission Groups",
        },

        filters: {
            search: "Search roles...",
        },

        table: {
            role: "Role",
            permissions: "Permissions",
            actions: "Actions",
        },

        values: {
            permissions: "permissions",
        },

        loading: {
            roles: "Loading roles...",
        },

        empty: "No roles found.",

        modal: {
            createRole: "Create Role",
            editRole: "Edit Role",
            newRole: "New Role",
            description:
                "Define the role name and choose the permissions it should have.",
        },

        form: {
            name: "Role Name",
            namePlaceholder: "Enter role name",

            permissions: "Permissions",

            permissionsDescription:
                "Select the permissions that users with this role will have.",

            create: "Create Role",
            saveChanges: "Save Changes",

            creating: "Creating...",
            saving: "Saving...",
        },

        confirmation: {
            delete:
                'Are you sure you want to delete the "{name}" role?',
        },

        errors: {
            loadRoles: "Failed to load roles.",
            createRole: "Failed to create role.",
            updateRole: "Failed to update role.",
            deleteRole: "Failed to delete role.",
            nameRequired: "Role name is required.",
        },

        permissions: {
            groups: {
                users: "Users",
                roles: "Roles",
                invitations: "Invitations",
                properties: "Properties",
                requests: "Requests",
                landing: "Landing",
                governorates: "Governorates",
                reports: "Reports",
            },

            users: {
                view: "View Users",
                manage: "Manage Users",
            },

            roles: {
                view: "View Roles",
                manage: "Manage Roles",
            },

            invitations: {
                view: "View Invitations",
                create: "Create Invitations",
            },

            properties: {
                view: "View Properties",
                create: "Create Properties",
                update: "Update Properties",
                delete: "Delete Properties",
            },

            requests: {
                view: "View Requests",
                manage: "Manage Requests",
            },

            landing: {
                view: "View Landing",
                manage: "Manage Landing",
            },

            governorates: {
                view: "View Governorates",
                manage: "Manage Governorates",
            },

            reports: {
                view: "View Reports",
            },
        },
    },

    ar: {
        eyebrow: "التحكم في الصلاحيات",

        title: "الأدوار",

        description:
            "إدارة أدوار النظام والصلاحيات الخاصة بها.",

        sectionTitle: "أدوار النظام",

        sectionDescription:
            "عرض وإدارة الأدوار المخصصة لمستخدمي النظام.",

        actions: {
            addRole: "إضافة دور",
            edit: "تعديل",
            delete: "حذف",
            cancel: "إلغاء",
            close: "إغلاق",
        },

        stats: {
            total: "إجمالي الأدوار",
            permissions: "الصلاحيات المتاحة",
            groups: "مجموعات الصلاحيات",
        },
        filters: {
            search: "البحث عن دور...",
        },

        table: {
            role: "الدور",
            permissions: "الصلاحيات",
            actions: "الإجراءات",
        },

        values: {
            permissions: "صلاحيات",
        },

        loading: {
            roles: "جاري تحميل الأدوار...",
        },

        empty: "لم يتم العثور على أدوار.",

        modal: {
            createRole: "إنشاء دور",
            editRole: "تعديل الدور",
            newRole: "دور جديد",
            description:
                "حدد اسم الدور واختر الصلاحيات التي يجب أن يمتلكها.",
        },

        form: {
            name: "اسم الدور",
            namePlaceholder: "أدخل اسم الدور",

            permissions: "الصلاحيات",

            permissionsDescription:
                "حدد الصلاحيات التي سيتمتع بها المستخدمون الذين يحملون هذا الدور.",

            create: "إنشاء الدور",
            saveChanges: "حفظ التغييرات",

            creating: "جاري الإنشاء...",
            saving: "جاري الحفظ...",
        },

        confirmation: {
            delete:
                'هل أنت متأكد أنك تريد حذف الدور "{name}"؟',
        },

        errors: {
            loadRoles: "فشل تحميل الأدوار.",
            createRole: "فشل إنشاء الدور.",
            updateRole: "فشل تحديث الدور.",
            deleteRole: "فشل حذف الدور.",
            nameRequired: "اسم الدور مطلوب.",
        },

        permissions: {
            groups: {
                users: "المستخدمون",
                roles: "الأدوار",
                invitations: "الدعوات",
                properties: "العقارات",
                requests: "الطلبات",
                landing: "الواجهة الرئيسية",
                governorates: "المحافظات",
                reports: "التقارير",
            },

            users: {
                view: "عرض المستخدمين",
                manage: "إدارة المستخدمين",
            },

            roles: {
                view: "عرض الأدوار",
                manage: "إدارة الأدوار",
            },

            invitations: {
                view: "عرض الدعوات",
                create: "إنشاء الدعوات",
            },

            properties: {
                view: "عرض العقارات",
                create: "إنشاء العقارات",
                update: "تعديل العقارات",
                delete: "حذف العقارات",
            },

            requests: {
                view: "عرض الطلبات",
                manage: "إدارة الطلبات",
            },

            landing: {
                view: "عرض الواجهة الرئيسية",
                manage: "إدارة الواجهة الرئيسية",
            },

            governorates: {
                view: "عرض المحافظات",
                manage: "إدارة المحافظات",
            },

            reports: {
                view: "عرض التقارير",
            },
        },
    },
};

export default roles;