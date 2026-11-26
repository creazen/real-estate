const invitations = {
    en: {
        eyebrow: "Access management",

        title: "Invitations",

        description:
            "Invite users to join the system with a specific role.",

        actions: {
            sendInvitation: "Send Invitation",
            cancel: "Cancel",
            view: "View",
        },

        stats: {
            total: "Total Invitations",
            pending: "Pending",
            used: "Used",
            expired: "Expired",
        },

        form: {
            title: "Send Invitation",

            email: "Email",
            emailPlaceholder: "user@example.com",

            role: "Role",
            selectRole: "Select a role",

            expiresIn: "Expires In",

            hours24: "24 hours",
            hours48: "48 hours",
            hours72: "72 hours",
            days7: "7 days",

            sending: "Sending...",
            sendInvitation: "Send Invitation",
        },

        table: {
            email: "Email",
            role: "Role",
            status: "Status",
            expires: "Expires",
            actions: "Actions",
        },

        status: {
            pending: "Pending",
            used: "Used",
            expired: "Expired",
        },

        empty: "No invitations found.",

        loading: "Loading invitations...",

        errors: {
            loadInvitations:
                "Failed to load invitations.",

            sendInvitation:
                "Failed to send invitation.",

            emailRequired:
                "Email is required.",

            roleRequired:
                "Please select a role.",
        },
    },

    ar: {
        eyebrow: "إدارة الوصول",

        title: "الدعوات",

        description:
            "قم بدعوة المستخدمين للانضمام إلى النظام مع تحديد الدور الخاص بهم.",

        actions: {
            sendInvitation: "إرسال دعوة",
            cancel: "إلغاء",
            view: "عرض",
        },

        stats: {
            total: "إجمالي الدعوات",
            pending: "قيد الانتظار",
            used: "مستخدمة",
            expired: "منتهية",
        },

        form: {
            title: "إرسال دعوة",

            email: "البريد الإلكتروني",
            emailPlaceholder: "user@example.com",

            role: "الدور",
            selectRole: "اختر دورًا",

            expiresIn: "تنتهي خلال",

            hours24: "24 ساعة",
            hours48: "48 ساعة",
            hours72: "72 ساعة",
            days7: "7 أيام",

            sending: "جارٍ الإرسال...",
            sendInvitation: "إرسال الدعوة",
        },

        table: {
            email: "البريد الإلكتروني",
            role: "الدور",
            status: "الحالة",
            expires: "تاريخ الانتهاء",
            actions: "الإجراءات",
        },

        status: {
            pending: "قيد الانتظار",
            used: "مستخدمة",
            expired: "منتهية",
        },

        empty: "لا توجد دعوات.",

        loading: "جارٍ تحميل الدعوات...",

        errors: {
            loadInvitations:
                "فشل تحميل الدعوات.",

            sendInvitation:
                "فشل إرسال الدعوة.",

            emailRequired:
                "البريد الإلكتروني مطلوب.",

            roleRequired:
                "يرجى اختيار دور.",
        },
    },
};

export default invitations;
