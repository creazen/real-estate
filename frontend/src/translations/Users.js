const users = {
  en: {
    eyebrow: "Administration",
    title: "Users",
    description: "Manage system users, roles and access.",

    stats: {
      total: "Total Users",
      active: "Active Users",
      inactive: "Inactive Users",
      roles: "Roles",
    },

    sectionTitle: "System Users",
    sectionDescription: "View and manage registered users.",

    filters: {
      search: "Search by username or email...",
      allRoles: "All Roles",
      allStatuses: "All Statuses",
    },

    table: {
      username: "Username",
      email: "Email",
      role: "Role",
      status: "Status",
      staff: "Staff",
      actions: "Actions",
    },

    status: {
      active: "Active",
      inactive: "Inactive",
    },

    values: {
      noRole: "No role",
      yes: "Yes",
      no: "No",
      empty: "-",
    },

    actions: {
      addUser: "Add User",
      view: "View",
      edit: "Edit",
      deactivate: "Deactivate",
    },

    loading: {
      users: "Loading users...",
      user: "Loading user...",
    },

    empty: "No users found.",

    modal: {
      userDetails: "User Details",
      userAccountInformation: "User account information.",
      editUser: "Edit User",
      updateAccountInformation: "Update user account information.",
      close: "Close",
    },

    form: {
      username: "Username",
      email: "Email",
      role: "Role",
      newPassword: "New Password",
      passwordPlaceholder: "Leave empty to keep current password",
      staffUser: "Staff user",
      noRole: "No role",
      cancel: "Cancel",
      saveChanges: "Save Changes",
      saving: "Saving...",
    },

    confirmation: {
      deactivate: 'Are you sure you want to deactivate "{username}"?',
    },

    errors: {
      loadUsers: "Failed to load users.",
      loadUsersAndRoles: "Failed to load users and roles.",
      loadUser: "Failed to load user.",
      updateUser: "Failed to update user.",
      deactivateUser: "Failed to deactivate user.",
    },
  },

  ar: {
    eyebrow: "الإدارة",
    title: "المستخدمون",
    description: "إدارة مستخدمي النظام والأدوار والصلاحيات.",

    stats: {
      total: "إجمالي المستخدمين",
      active: "المستخدمون النشطون",
      inactive: "المستخدمون غير النشطين",
      roles: "الأدوار",
    },

    sectionTitle: "مستخدمو النظام",
    sectionDescription: "عرض وإدارة المستخدمين المسجلين.",

    filters: {
      search: "البحث باسم المستخدم أو البريد الإلكتروني...",
      allRoles: "جميع الأدوار",
      allStatuses: "جميع الحالات",
    },

    table: {
      username: "اسم المستخدم",
      email: "البريد الإلكتروني",
      role: "الدور",
      status: "الحالة",
      staff: "موظف",
      actions: "الإجراءات",
    },

    status: {
      active: "نشط",
      inactive: "غير نشط",
    },

    values: {
      noRole: "بدون دور",
      yes: "نعم",
      no: "لا",
      empty: "-",
    },

    actions: {
      addUser: "إضافة مستخدم",
      view: "عرض",
      edit: "تعديل",
      deactivate: "تعطيل",
    },

    loading: {
      users: "جاري تحميل المستخدمين...",
      user: "جاري تحميل المستخدم...",
    },

    empty: "لم يتم العثور على مستخدمين.",

    modal: {
      userDetails: "تفاصيل المستخدم",
      userAccountInformation: "معلومات حساب المستخدم.",
      editUser: "تعديل المستخدم",
      updateAccountInformation: "تحديث معلومات حساب المستخدم.",
      close: "إغلاق",
    },

    form: {
      username: "اسم المستخدم",
      email: "البريد الإلكتروني",
      role: "الدور",
      newPassword: "كلمة المرور الجديدة",
      passwordPlaceholder:
        "اترك الحقل فارغًا للاحتفاظ بكلمة المرور الحالية",
      staffUser: "مستخدم موظف",
      noRole: "بدون دور",
      cancel: "إلغاء",
      saveChanges: "حفظ التغييرات",
      saving: "جاري الحفظ...",
    },

    confirmation: {
      deactivate:
        'هل أنت متأكد أنك تريد تعطيل المستخدم "{username}"؟',
    },errors: {
      loadUsers: "فشل تحميل المستخدمين.",
      loadUsersAndRoles: "فشل تحميل المستخدمين والأدوار.",
      loadUser: "فشل تحميل المستخدم.",
      updateUser: "فشل تحديث المستخدم.",
      deactivateUser: "فشل تعطيل المستخدم.",
    },
  },
};

export default users;