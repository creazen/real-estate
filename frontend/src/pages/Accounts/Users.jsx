import { useEffect, useMemo, useState } from "react";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

import "./Users.css";

function Icon({ name, size = 20 }) {
    const common = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
    };

    const icons = {
        search: (
            <svg {...common}>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
            </svg>
        ),

        user: (
            <svg {...common}>
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c.8-3.5 3.1-5 7-5s6.2 1.5 7 5" />
            </svg>
        ),

        users: (
            <svg {...common}>
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),

        edit: (
            <svg {...common}>
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
        ),

        eye: (
            <svg {...common}>
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                <circle cx="12" cy="12" r="2.5" />
            </svg>
        ),

        ban: (
            <svg {...common}>
                <circle cx="12" cy="12" r="9" />
                <path d="m5.5 5.5 13 13" />
            </svg>
        ),

        plus: (
            <svg {...common}>
                <path d="M12 5v14" />
                <path d="M5 12h14" />
            </svg>
        ),

        close: (
            <svg {...common}>
                <path d="m6 6 12 12" />
                <path d="m18 6-12 12" />
            </svg>
        ),

        check: (
            <svg {...common}>
                <path d="m5 12 4 4L19 6" />
            </svg>
        ),

        shield: (
            <svg {...common}>
                <path d="M12 3 20 6v5c0 5-3.2 8.7-8 10-4.8-1.3-8-5-8-10V6Z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        ),
    };

    return icons[name] || null;
}

function Users() {
    const { t } = useTranslation();

    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]);

    const [loading, setLoading] = useState(true);
    const [rolesLoading, setRolesLoading] = useState(true);

    const [selectedUser, setSelectedUser] = useState(null);
    const [editingUser, setEditingUser] = useState(null);

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const [editForm, setEditForm] = useState({
        username: "",
        email: "",
        role: "",
        password: "",
        is_staff: false,
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadInitialData() {
            setLoading(true);
            setRolesLoading(true);
            setError("");

            try {
                const [usersData, rolesData] = await Promise.all([
                    apiRequest("/accounts/users/"),
                    apiRequest("/accounts/roles/"),
                ]);

                if (cancelled) {
                    return;
                }

                setUsers(
                    Array.isArray(usersData)
                        ? usersData
                        : usersData.results || []
                );

                setRoles(
                    Array.isArray(rolesData)
                        ? rolesData
                        : rolesData.results || []
                );
            } catch (err) {
                if (cancelled) {
                    return;
                }

                setError(
                    err.message ||
                    t("users.errors.loadUsersAndRoles")
                );
            } finally {
                if (!cancelled) {
                    setLoading(false);
                    setRolesLoading(false);
                }
            }
        }

        loadInitialData();

        return () => {
            cancelled = true;
        };
    }, []);

    async function openUser(userId) {
        try {
            const user = await apiRequest(
                `/accounts/users/${userId}/`
            );

            setSelectedUser(user);
        } catch (err) {
            setError(
                err.message ||
                t("users.errors.loadUser")
            );
        }
    }

    function openEdit(user) {
        setEditingUser(user);

        setEditForm({
            username: user.username || "",
            email: user.email || "",
            role: user.role?.id || "",
            password: "",
            is_staff: Boolean(user.is_staff),
        });
    }

    function closeModal() {
        setSelectedUser(null);
        setEditingUser(null);
    }

    function handleEditChange(event) {
        const { name, value, type, checked } = event.target;

        setEditForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    async function handleSave() {
        if (!editingUser) {
            return;
        }

        setSaving(true);
        setError("");

        try {
            const payload = {
                username: editForm.username,
                email: editForm.email,
                role: editForm.role || null,
                is_staff: editForm.is_staff,
            };

            if (editForm.password.trim()) {
                payload.password = editForm.password;
            }

            const updatedUser = await apiRequest(
                `/accounts/users/${editingUser.id}/edit/`,
                {
                    method: "PUT",
                    body: payload,
                }
            );

            setUsers((currentUsers) =>
                currentUsers.map((user) =>
                    user.id === updatedUser.id
                        ? updatedUser
                        : user
                )
            );

            setEditingUser(null);
            setSelectedUser(null);
        } catch (err) {
            setError(
                err.message ||
                t("users.errors.updateUser")
            );
        } finally {
            setSaving(false);
        }
    }

    async function deactivateUser(user) {
        const confirmed = window.confirm(
            t("users.confirmation.deactivate", {
                username: user.username,
            })
        );

        if (!confirmed) {
            return;
        }

        try {
            await apiRequest(
                `/accounts/users/${user.id}/delete/`,
                {
                    method: "DELETE",
                }
            );

            setUsers((currentUsers) =>
                currentUsers.map((item) =>
                    item.id === user.id
                        ? {
                              ...item,
                              is_active: false,
                          }
                        : item
                )
            );

            if (selectedUser?.id === user.id) {
                setSelectedUser((current) => ({
                    ...current,
                    is_active: false,
                }));
            }
        } catch (err) {
            setError(
                err.message ||
                t("users.errors.deactivateUser")
            );
        }
    }

    const filteredUsers = useMemo(() => {
        const normalizedSearch =
            search.trim().toLowerCase();
            return users.filter((user) => {
            const matchesSearch =
                !normalizedSearch ||
                user.username
                    ?.toLowerCase()
                    .includes(normalizedSearch) ||
                user.email
                    ?.toLowerCase()
                    .includes(normalizedSearch);

            const matchesRole =
                !roleFilter ||
                String(user.role?.id) === String(roleFilter);

            const matchesStatus =
                !statusFilter ||
                (statusFilter === "active" &&
                    user.is_active) ||
                (statusFilter === "inactive" &&
                    !user.is_active);

            return (
                matchesSearch &&
                matchesRole &&
                matchesStatus
            );
        });
    }, [users, search, roleFilter, statusFilter]);

    const activeUsers = users.filter(
        (user) => user.is_active
    ).length;

    const inactiveUsers = users.filter(
        (user) => !user.is_active
    ).length;

    return (
        <div className="users-page">
            <div className="users-container">

                <header className="users-header">
                    <div>
                        <span className="users-eyebrow">
                            {t("users.eyebrow")}
                        </span>

                        <h1>{t("users.title")}</h1>

                        <p>
                            {t("users.description")}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="users-primary-button"
                    >
                        <Icon name="plus" size={18} />

                        <span>
                            {t("users.actions.addUser")}
                        </span>
                    </button>
                </header>

                {error && (
                    <div className="users-alert">
                        <span>{error}</span>

                        <button
                            type="button"
                            onClick={() => setError("")}
                            aria-label={t("users.modal.close")}
                        >
                            <Icon name="close" size={18} />
                        </button>
                    </div>
                )}

                <section className="users-stats">

                    <div className="users-stat-card">
                        <div className="users-stat-icon">
                            <Icon name="users" size={21} />
                        </div>

                        <div>
                            <span>
                                {t("users.stats.total")}
                            </span>

                            <strong>
                                {users.length}
                            </strong>
                        </div>
                    </div>

                    <div className="users-stat-card">
                        <div className="users-stat-icon users-stat-icon--active">
                            <Icon name="check" size={20} />
                        </div>

                        <div>
                            <span>
                                {t("users.stats.active")}
                            </span>

                            <strong>
                                {activeUsers}
                            </strong>
                        </div>
                    </div>

                    <div className="users-stat-card">
                        <div className="users-stat-icon users-stat-icon--muted">
                            <Icon name="ban" size={20} />
                        </div>

                        <div>
                            <span>
                                {t("users.stats.inactive")}
                            </span>
                            <strong>
                                {inactiveUsers}
                            </strong>
                        </div>
                    </div>

                    <div className="users-stat-card">
                        <div className="users-stat-icon">
                            <Icon name="shield" size={20} />
                        </div>

                        <div>
                            <span>
                                {t("users.stats.roles")}
                            </span>

                            <strong>
                                {roles.length}
                            </strong>
                        </div>
                    </div>

                </section>

                <section className="users-card">

                    <div className="users-card-header">
                        <div>
                            <h2>
                                {t("users.sectionTitle")}
                            </h2>

                            <p>
                                {t("users.sectionDescription")}
                            </p>
                        </div>

                        <span className="users-result-count">
                            {filteredUsers.length}
                        </span>
                    </div>

                    <div className="users-filters">

                        <div className="users-search">
                            <Icon name="search" size={18} />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder={t(
                                    "users.filters.search"
                                )}
                            />
                        </div>

                        <select
                            value={roleFilter}
                            onChange={(event) =>
                                setRoleFilter(event.target.value)
                            }
                            disabled={rolesLoading}
                        >
                            <option value="">
                                {t("users.filters.allRoles")}
                            </option>

                            {roles.map((role) => (
                                <option
                                    key={role.id}
                                    value={role.id}
                                >
                                    {role.name}
                                </option>
                            ))}
                        </select>

                        <select
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(event.target.value)
                            }
                        >
                            <option value="">
                                {t("users.filters.allStatuses")}
                            </option>

                            <option value="active">
                                {t("users.status.active")}
                            </option>

                            <option value="inactive">
                                {t("users.status.inactive")}
                            </option>
                        </select>

                    </div>

                    <div className="users-table-wrapper">

                        {loading ? (
                            <div className="users-state">
                                <div className="users-spinner" />
                                <span>
                                    {t("users.loading.users")}
                                </span>
                            </div>
                        ) : filteredUsers.length === 0 ? (
                            <div className="users-state">
                                <div className="users-empty-icon">
                                    <Icon name="users" size={25} />
                                </div>

                                <strong>
                                    {t("users.empty")}
                                </strong>
                            </div>
                        ) : (
                            <table className="users-table">
                                <thead>
                                    <tr>
                                        <th>
                                            {t(
                                                "users.table.username"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "users.table.email"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "users.table.role"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "users.table.status"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "users.table.staff"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "users.table.actions"
                                            )}
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id}>

                                            <td>
                                                <div className="users-person">

                                                    <div className="users-avatar">
                                                        {user.username
                                                            ?.charAt(0)
                                                            ?.toUpperCase()}
                                                    </div>

                                                    <div>
                                                        <strong>
                                                            {user.username}
                                                        </strong>

                                                        <span>
                                                            #{user.id}
                                                        </span>
                                                    </div>

                                                </div>
                                            </td>

                                            <td>
                                                <span className="users-email">
                                                    {user.email || "-"}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="users-role">
                                                    {user.role?.name ||
                                                        t(
                                                            "users.values.noRole"
                                                        )}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={
                                                        user.is_active
                                                            ? "users-status users-status--active"
                                                            : "users-status users-status--inactive"
                                                    }
                                                >
                                                    <span className="users-status-dot" />

                                                    {user.is_active
                                                        ? t(
                                                              "users.status.active"
                                                          )
                                                        : t(
                                                              "users.status.inactive"
                                                          )}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="users-staff">
                                                    {user.is_staff
                                                        ? t(
                                                              "users.values.yes"
                                                          )
                                                        : t(
                                                              "users.values.no"
                                                          )}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="users-actions">

                                                    <button
                                                        type="button"
                                                        className="users-icon-button"
                                                        onClick={() =>
                                                            openUser(
                                                                user.id
                                                            )
                                                        }
                                                        title={t(
                                                            "users.actions.view"
                                                        )}
                                                    >
                                                        <Icon
                                                            name="eye"
                                                            size={17}
                                                        />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="users-icon-button"
                                                        onClick={() =>
                                                            openEdit(
                                                                user
                                                            )
                                                        }
                                                        title={t(
                                                            "users.actions.edit"
                                                        )}
                                                    >
                                                        <Icon
                                                            name="edit"
                                                            size={17}
                                                        />
                                                    </button>

                                                    {user.is_active && (
                                                        <button
                                                            type="button"
                                                            className="users-icon-button users-icon-button--danger"
                                                            onClick={() =>
                                                                deactivateUser(
                                                                    user
                                                                )
                                                            }
                                                            title={t(
                                                                "users.actions.deactivate"
                                                            )}
                                                        >
                                                            <Icon
                                                                name="ban"
                                                                size={17}
                                                            />
                                                        </button>
                                                    )}

                                                </div>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}

                    </div>

                </section>
            </div>

            {selectedUser && (
                <div
                    className="users-modal-overlay"
                    onMouseDown={(event) => {
                        if (
                            event.target === event.currentTarget
                        ) {
                            closeModal();
                        }
                    }}
                >
                    <div className="users-modal">

                        <div className="users-modal-header">
                            <div>
                                <span className="users-eyebrow">
                                    {t(
                                        "users.modal.userDetails"
                                    )}
                                </span>

                                <h2>
                                    {selectedUser.username}
                                </h2>
                            </div>

                            <button
                                type="button"
                                className="users-modal-close"
                                onClick={closeModal}
                            >
                                <Icon name="close" size={20} />
                            </button>
                        </div>
                        <div className="users-profile">

                            <div className="users-profile-avatar">
                                {selectedUser.username
                                    ?.charAt(0)
                                    ?.toUpperCase()}
                            </div>

                            <div>
                                <strong>
                                    {selectedUser.username}
                                </strong>

                                <span>
                                    {selectedUser.email ||
                                        t(
                                            "users.values.empty"
                                        )}
                                </span>
                            </div>

                            <span
                                className={
                                    selectedUser.is_active
                                        ? "users-status users-status--active"
                                        : "users-status users-status--inactive"
                                }
                            >
                                <span className="users-status-dot" />

                                {selectedUser.is_active
                                    ? t(
                                          "users.status.active"
                                      )
                                    : t(
                                          "users.status.inactive"
                                      )}
                            </span>

                        </div>

                        <div className="users-details-grid">

                            <div>
                                <span>
                                    {t(
                                        "users.form.username"
                                    )}
                                </span>

                                <strong>
                                    {selectedUser.username}
                                </strong>
                            </div>

                            <div>
                                <span>
                                    {t("users.form.email")}
                                </span>

                                <strong>
                                    {selectedUser.email ||
                                        t(
                                            "users.values.empty"
                                        )}
                                </strong>
                            </div>

                            <div>
                                <span>
                                    {t("users.form.role")}
                                </span>

                                <strong>
                                    {selectedUser.role?.name ||
                                        t(
                                            "users.values.noRole"
                                        )}
                                </strong>
                            </div>

                            <div>
                                <span>
                                    {t("users.table.staff")}
                                </span>

                                <strong>
                                    {selectedUser.is_staff
                                        ? t(
                                              "users.values.yes"
                                          )
                                        : t(
                                              "users.values.no"
                                          )}
                                </strong>
                            </div>

                        </div>

                        <div className="users-modal-footer">
                            <button
                                type="button"
                                className="users-secondary-button"
                                onClick={closeModal}
                            >
                                {t("users.modal.close")}
                            </button>

                            <button
                                type="button"
                                className="users-primary-button"
                                onClick={() => {
                                    openEdit(selectedUser);
                                    setSelectedUser(null);
                                }}
                            >
                                <Icon name="edit" size={17} />

                                {t("users.actions.edit")}
                            </button>

                        </div>

                    </div>
                </div>
            )}

            {editingUser && (
                <div
                    className="users-modal-overlay"
                    onMouseDown={(event) => {
                        if (
                            event.target === event.currentTarget
                        ) {
                            closeModal();
                        }
                    }}
                >
                    <div className="users-modal">

                        <div className="users-modal-header">
                            <div>
                                <span className="users-eyebrow">
                                    {t(
                                        "users.modal.editUser"
                                    )}
                                </span>

                                <h2>
                                    {editingUser.username}
                                </h2>

                                <p>
                                    {t(
                                        "users.modal.updateAccountInformation"
                                    )}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="users-modal-close"
                                onClick={closeModal}
                            >
                                <Icon name="close" size={20} />
                            </button>
                        </div>

                        <div className="users-form">

                            <label>
                                <span>
                                    {t(
                                        "users.form.username"
                                    )}
                                </span>

                                <input
                                    name="username"
                                    value={editForm.username}
                                    onChange={handleEditChange}
                                />
                            </label>

                            <label>
                                <span>
                                    {t("users.form.email")}
                                </span>

                                <input
                                    type="email"
                                    name="email"
                                    value={editForm.email}
                                    onChange={handleEditChange}
                                />
                            </label>

                            <label>
                                <span>
                                    {t("users.form.role")}
                                </span>

                                <select
                                    name="role"
                                    value={editForm.role}
                                    onChange={handleEditChange}
                                >
                                    <option value="">
                                        {t(
                                            "users.form.noRole"
                                        )}
                                    </option>

                                    {roles.map((role) => (
                                        <option
                                            key={role.id}
                                            value={role.id}
                                        >
                                            {role.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                <span>
                                    {t(
                                        "users.form.newPassword"
                                    )}
                                </span>

                                <input
                                    type="password"
                                    name="password"
                                    value={editForm.password}
                                    onChange={handleEditChange}
                                    placeholder={t(
                                        "users.form.passwordPlaceholder"
                                    )}
                                />
                            </label>

                            <label className="users-checkbox">
                                <input
                                    type="checkbox"
                                    name="is_staff"
                                    checked={editForm.is_staff}
                                    onChange={handleEditChange}
                                />

                                <span>
                                    {t(
                                        "users.form.staffUser"
                                    )}
                                </span>
                            </label>

                        </div>

                        <div className="users-modal-footer">

                            <button
                                type="button"
                                className="users-secondary-button"
                                onClick={closeModal}
                            >
                                {t("users.form.cancel")}
                            </button>

                            <button
                                type="button"
                                className="users-primary-button"
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving
                                    ? t(
                                          "users.form.saving"
                                      )
                                    : t(
                                          "users.form.saveChanges"
                                      )}
                            </button>

                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}

export default Users;
