const dashboard = {
    en: {
        header: {
            eyebrow: "Overview",
            title: "Dashboard",
            description:
                "Manage your real estate business from one place.",
        },

        overview: {
            eyebrow: "Business Overview",
            title: "At a glance",

            stats: {
                properties: {
                    label: "Total Properties",
                    note: "Properties in inventory",
                },
                saleRequests: {
                    label: "Sale Requests",
                    note: "Property sale requests",
                },
                searchRequests: {
                    label: "Search Requests",
                    note: "Customer property requests",
                },
                activeUsers: {
                    label: "Active Users",
                    note: "Active admin accounts",
                },
            },
        },

        quickAccess: {
            eyebrow: "Quick Access",
            title: "Common Actions",
            description:
                "Quickly access the most important management areas.",

            actions: {
                addProperty: {
                    title: "Add Property",
                    description:
                        "Add a new property to your inventory.",
                },
                properties: {
                    title: "Properties",
                    description:
                        "View and manage your properties.",
                },
                searchRequests: {
                    title: "Search Requests",
                    description:
                        "Review customer property requests.",
                },
                saleRequests: {
                    title: "Sale Requests",
                    description:
                        "Review submitted sale requests.",
                },
            },
        },

        management: {
            eyebrow: "Management",
            title: "System Management",
            description:
                "Manage the data and access that powers the platform.",

            properties: {
                label: "Properties",
                title: "Property Inventory",
                description:
                    "Manage properties, availability and details.",
            },

            governorates: {
                label: "Locations",
                title: "Governorates",
                description:
                    "Manage governorates used across property data.",
            },

            users: {
                label: "Accounts",
                title: "Users",
                description:
                    "Manage staff accounts and their access.",
            },

            roles: {
                label: "Access",
                title: "Roles",
                description:
                    "Configure roles and system permissions.",
            },

            invitations: {
                label: "Accounts",
                title: "Invitations",
                description:
                    "Invite new staff members to the system.",
            },

            landing: {
                label: "Website",
                title: "Landing Settings",
                description:
                    "Manage public website configuration.",
            },
        },

        websiteServices: {
            eyebrow: "Public Website",
            title: "Website Services",
            description:
                "Control which services are available to visitors.",

            buying: {
                title: "Buying Property",
                description:
                    "Allow customers to search for and request properties.",
            },

            selling: {
                title: "Selling Property",
                description:
                    "Allow customers to submit properties for sale.",
            },
            errors: {
                load:
                    "Failed to load website services.",
                buying:
                    "Failed to update buying service.",
                selling:
                    "Failed to update selling service.",
            },
        },

        requests: {
            eyebrow: "Requests",
            title: "Customer Requests",
            description:
                "Access customer requests submitted through the website.",

            search: "Search Requests",
            sale: "Sale Requests",
        },
    },

    ar: {
        header: {
            eyebrow: "نظرة عامة",
            title: "لوحة التحكم",
            description:
                "أدر أعمالك العقارية من مكان واحد.",
        },

        overview: {
            eyebrow: "نظرة عامة على الأعمال",
            title: "ملخص سريع",

            stats: {
                properties: {
                    label: "إجمالي العقارات",
                    note: "العقارات الموجودة في المخزون",
                },
                saleRequests: {
                    label: "طلبات البيع",
                    note: "طلبات بيع العقارات",
                },
                searchRequests: {
                    label: "طلبات البحث",
                    note: "طلبات العملاء العقارية",
                },
                activeUsers: {
                    label: "المستخدمون النشطون",
                    note: "حسابات الإدارة النشطة",
                },
            },
        },

        quickAccess: {
            eyebrow: "الوصول السريع",
            title: "الإجراءات الشائعة",
            description:
                "الوصول السريع إلى أهم أقسام الإدارة.",

            actions: {
                addProperty: {
                    title: "إضافة عقار",
                    description:
                        "إضافة عقار جديد إلى المخزون.",
                },
                properties: {
                    title: "العقارات",
                    description:
                        "عرض وإدارة العقارات.",
                },
                searchRequests: {
                    title: "طلبات البحث",
                    description:
                        "مراجعة طلبات العملاء العقارية.",
                },
                saleRequests: {
                    title: "طلبات البيع",
                    description:
                        "مراجعة طلبات بيع العقارات.",
                },
            },
        },

        management: {
            eyebrow: "الإدارة",
            title: "إدارة النظام",
            description:
                "إدارة البيانات وصلاحيات الوصول التي تشغل المنصة.",

            properties: {
                label: "العقارات",
                title: "مخزون العقارات",
                description:
                    "إدارة العقارات وتوافرها وبياناتها.",
            },

            governorates: {
                label: "المواقع",
                title: "المحافظات",
                description:
                    "إدارة المحافظات المستخدمة في بيانات العقارات.",
            },

            users: {
                label: "الحسابات",
                title: "المستخدمون",
                description:
                    "إدارة حسابات الموظفين وصلاحيات الوصول.",
            },

            roles: {
                label: "الوصول",
                title: "الأدوار",
                description:
                    "إعداد الأدوار وصلاحيات النظام.",
            },

            invitations: {
                label: "الحسابات",
                title: "الدعوات",
                description:
                    "دعوة موظفين جدد إلى النظام.",
            },

            landing: {
                label: "الموقع",
                title: "إعدادات الموقع",
                description:
                    "إدارة إعدادات الموقع العام.",
            },
        },

        websiteServices: {
            eyebrow: "الموقع العام",
            title: "خدمات الموقع",
            description:
                "التحكم في الخدمات المتاحة لزوار الموقع.",
            buying: {
                title: "شراء عقار",
                description:
                    "السماح للعملاء بالبحث عن العقارات وطلبها.",
            },

            selling: {
                title: "بيع عقار",
                description:
                    "السماح للعملاء بتقديم عقارات للبيع.",
            },

            errors: {
                load:
                    "فشل تحميل خدمات الموقع.",
                buying:
                    "فشل تحديث خدمة شراء العقارات.",
                selling:
                    "فشل تحديث خدمة بيع العقارات.",
            },
        },

        requests: {
            eyebrow: "الطلبات",
            title: "طلبات العملاء",
            description:
                "الوصول إلى طلبات العملاء المقدمة من خلال الموقع.",

            search: "طلبات البحث",
            sale: "طلبات البيع",
        },
    },
};

export default dashboard;