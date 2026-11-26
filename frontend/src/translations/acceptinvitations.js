const acceptInvitation = {
    en: {
        eyebrow: "Account setup",

        title: "Accept Invitation",

        description:
            "Complete your account setup to join the system.",

        invitation: {
            title: "Invitation Details",
            email: "Email",
            role: "Role",
            expires: "Expires",
        },

        form: {
            username: "Username",
            usernamePlaceholder:
                "Enter your username",

            password: "Password",
            passwordPlaceholder:
                "Enter your password",

            createAccount: "Create Account",
            creatingAccount: "Creating Account...",
        },

        states: {
            loading: "Loading invitation...",
            invitation: "Invitation",
        },

        success: {
            title: "Account Created Successfully",

            description:
                "Your account has been created successfully.",

            redirect:
                "Redirecting you to the login page...",
        },

        errors: {
            tokenMissing:
                "Invitation token is missing.",

            invalidInvitation:
                "Invalid or expired invitation.",

            usernameRequired:
                "Username is required.",

            passwordRequired:
                "Password is required.",

            createAccount:
                "Failed to create account.",
        },
    },

    ar: {
        eyebrow: "إعداد الحساب",

        title: "قبول الدعوة",

        description:
            "أكمل إعداد حسابك للانضمام إلى النظام.",

        invitation: {
            title: "بيانات الدعوة",
            email: "البريد الإلكتروني",
            role: "الدور",
            expires: "تاريخ الانتهاء",
        },

        form: {
            username: "اسم المستخدم",
            usernamePlaceholder:
                "أدخل اسم المستخدم",

            password: "كلمة المرور",
            passwordPlaceholder:
                "أدخل كلمة المرور",

            createAccount: "إنشاء الحساب",
            creatingAccount: "جارٍ إنشاء الحساب...",
        },

        states: {
            loading: "جارٍ تحميل الدعوة...",
            invitation: "الدعوة",
        },

        success: {
            title: "تم إنشاء الحساب بنجاح",

            description:
                "تم إنشاء حسابك بنجاح.",

            redirect:
                "جارٍ تحويلك إلى صفحة تسجيل الدخول...",
        },

        errors: {
            tokenMissing:
                "رمز الدعوة غير موجود.",

            invalidInvitation:
                "الدعوة غير صالحة أو انتهت صلاحيتها.",

            usernameRequired:
                "اسم المستخدم مطلوب.",

            passwordRequired:
                "كلمة المرور مطلوبة.",

            createAccount:
                "فشل إنشاء الحساب.",
        },
    },
};

export default acceptInvitation;