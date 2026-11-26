import { useEffect, useMemo, useState } from "react";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

import "./Roles.css";


const PERMISSIONS = [
    {
        group: "Users",
        permissions: [
            {
                key: "users.view",
                label: "View Users",
            },
            {
                key: "users.manage",
                label: "Manage Users",
            },
        ],
    },
    {
        group: "Roles",
        permissions: [
            {
                key: "roles.view",
                label: "View Roles",
            },
            {
                key: "roles.manage",
                label: "Manage Roles",
            },
        ],
    },
    {
        group: "Invitations",
        permissions: [
            {
                key: "invitations.view",
                label: "View Invitations",
            },
            {
                key: "invitations.create",
                label: "Create Invitations",
            },
        ],
    },
    {
        group: "Properties",
        permissions: [
            {
                key: "properties.view",
                label: "View Properties",
            },
            {
                key: "properties.create",
                label: "Create Properties",
            },
            {
                key: "properties.update",
                label: "Update Properties",
            },
            {
                key: "properties.delete",
                label: "Delete Properties",
            },
        ],
    },
    {
        group: "Requests",
        permissions: [
            {
                key: "requests.view",
                label: "View Requests",
            },
            {
                key: "requests.manage",
                label: "Manage Requests",
            },
        ],
    },
    {
        group: "Landing",
        permissions: [
            {
                key: "landing.view",
                label: "View Landing",
            },
            {
                key: "landing.manage",
                label: "Manage Landing",
            },
        ],
    },
    {
        group: "Governorates",
        permissions: [
            {
                key: "governorates.view",
                label: "View Governorates",
            },
            {
                key: "governorates.manage",
                label: "Manage Governorates",
            },
        ],
    },
    {
        group: "Reports",
        permissions: [
            {
                key: "reports.view",
                label: "View Reports",
            },
        ],
    },
];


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

        shield: (
            <svg {...common}>
                <path d="M12 3 20 6v5c0 5-3.2 8.7-8 10-4.8-1.3-8-5-8-10V6Z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        ),

        plus: (
            <svg {...common}>
                <path d="M12 5v14" />
                <path d="M5 12h14" />
            </svg>
        ),

        edit: (
            <svg {...common}>
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
        ),

        trash: (
            <svg {...common}>
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="M19 6l-1 15H6L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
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
    };

    return icons[name] || null;
}


function Roles() {
    const { t } = useTranslation();

    const [roles, setRoles] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingRole, setEditingRole] = useState(null);

    const [name, setName] = useState("");
    const [permissions, setPermissions] = useState([]);


    useEffect(() => {
        let cancelled = false;

        async function loadRoles() {
            setLoading(true);
            setError("");

            try {
                const data = await apiRequest(
                    "/accounts/roles/"
                );

                if (cancelled) {
                    return;
                }

                setRoles(
                    Array.isArray(data)
                        ? data
                        : data.results || []
                );
            } catch (err) {
                if (cancelled) {
                    return;
                }

                setError(
                    err.message ||
                    t("roles.errors.loadRoles")
                );
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadRoles();

        return () => {
            cancelled = true;
        };
    }, []);


    const filteredRoles = useMemo(() => {
        const value = search.trim().toLowerCase();

        if (!value) {
            return roles;
        }

        return roles.filter((role) =>
            role.name?.toLowerCase().includes(value)
        );
    }, [roles, search]);


    const totalPermissions = useMemo(() => {
        return PERMISSIONS.reduce(
            (total, group) =>
                total + group.permissions.length,
            0
        );
    }, []);


    function resetForm() {
        setName("");
        setPermissions([]);
        setEditingRole(null);
        setShowForm(false);
    }


    function handleCreate() {
        setEditingRole(null);
        setName("");
        setPermissions([]);
        setError("");
        setShowForm(true);
    }


    function handleEdit(role) {
        setEditingRole(role);

        setName(role.name || "");

        setPermissions(
            Array.isArray(role.permissions)
                ? role.permissions
                : []
        );

        setError("");
        setShowForm(true);
    }


    function handlePermissionChange(permission) {
        setPermissions((current) => {
            if (current.includes(permission)) {
                return current.filter(
                    (item) => item !== permission
                );
            }

            return [
                ...current,
                permission,
            ];
        });
    }


    async function reloadRoles() {
        const data = await apiRequest(
            "/accounts/roles/"
        );

        setRoles(
            Array.isArray(data)
                ? data
                : data.results || []
        );
    }


    async function handleSubmit(event) {
        event.preventDefault();

        if (!name.trim()) {
            setError(
                t("roles.errors.nameRequired")
            );

            return;
        }

        setSaving(true);
        setError("");

        try {
            if (editingRole) {
                await apiRequest(
                    `/accounts/roles/${editingRole.id}/`,
                    {
                        method: "PATCH",
                        body: {
                            name: name.trim(),
                            permissions,
                        },
                    }
                );
            } else {
                await apiRequest(
                    "/accounts/roles/",
                    {
                        method: "POST",
                        body: {
                            name: name.trim(),
                            permissions,
                        },
                    }
                );
            }

            await reloadRoles();

            resetForm();
        } catch (err) {
            setError(
                err.message ||
                (
                    editingRole
                        ? t("roles.errors.updateRole")
                        : t("roles.errors.createRole")
                )
            );
        } finally {
            setSaving(false);
        }
    }


    async function handleDelete(role) {
        const confirmed = window.confirm(
            t("roles.confirmation.delete", {
                name: role.name,
            })
        );

        if (!confirmed) {
            return;
        }

        setError("");

        try {
            await apiRequest(
                `/accounts/roles/${role.id}/`,
                {
                    method: "DELETE",
                }
            );

            setRoles((currentRoles) =>
                currentRoles.filter(
                    (item) => item.id !== role.id
                )
            );
        } catch (err) {
            setError(
                err.message ||
                t("roles.errors.deleteRole")
            );
        }
    }


    return (
        <div className="roles-page">

            <div className="roles-container">

                <header className="roles-header">

                    <div>
                        <span className="roles-eyebrow">
                            {t("roles.eyebrow")}
                        </span>

                        <h1>
                            {t("roles.title")}
                        </h1>

                        <p>
                            {t("roles.description")}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="roles-primary-button"
                        onClick={handleCreate}
                    >
                        <Icon name="plus" size={18} />

                        <span>
                            {t("roles.actions.addRole")}
                        </span>
                    </button>

                </header>


                {error && !showForm && (
                    <div className="roles-alert">

                        <span>
                            {error}
                        </span>

                        <button
                            type="button"
                            onClick={() => setError("")}
                            aria-label={t("roles.actions.close")}
                        >
                            <Icon
                                name="close"
                                size={18}
                            />
                        </button>

                    </div>
                )}


                <section className="roles-stats">

                    <div className="roles-stat-card">

                        <div className="roles-stat-icon">
                            <Icon
                                name="shield"
                                size={21}
                            />
                        </div>

                        <div>
                            <span>
                                {t("roles.stats.total")}
                            </span>
                            <strong>
                                {roles.length}
                            </strong>
                        </div>

                    </div>


                    <div className="roles-stat-card">

                        <div className="roles-stat-icon">
                            <Icon
                                name="check"
                                size={20}
                            />
                        </div>

                        <div>
                            <span>
                                {t("roles.stats.permissions")}
                            </span>

                            <strong>
                                {totalPermissions}
                            </strong>
                        </div>

                    </div>


                    <div className="roles-stat-card">

                        <div className="roles-stat-icon">
                            <Icon
                                name="shield"
                                size={20}
                            />
                        </div>

                        <div>
                            <span>
                                {t("roles.stats.groups")}
                            </span>

                            <strong>
                                {PERMISSIONS.length}
                            </strong>
                        </div>

                    </div>

                </section>


                <section className="roles-card">

                    <div className="roles-card-header">

                        <div>
                            <h2>
                                {t("roles.sectionTitle")}
                            </h2>

                            <p>
                                {t(
                                    "roles.sectionDescription"
                                )}
                            </p>
                        </div>

                        <span className="roles-result-count">
                            {filteredRoles.length}
                        </span>

                    </div>


                    <div className="roles-filters">

                        <div className="roles-search">

                            <Icon
                                name="search"
                                size={18}
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(
                                        event.target.value
                                    )
                                }
                                placeholder={t(
                                    "roles.filters.search"
                                )}
                            />

                        </div>

                    </div>


                    <div className="roles-table-wrapper">

                        {loading ? (
                            <div className="roles-state">

                                <div className="roles-spinner" />

                                <span>
                                    {t(
                                        "roles.loading.roles"
                                    )}
                                </span>

                            </div>
                        ) : filteredRoles.length === 0 ? (
                            <div className="roles-state">

                                <div className="roles-empty-icon">
                                    <Icon
                                        name="shield"
                                        size={25}
                                    />
                                </div>

                                <strong>
                                    {t("roles.empty")}
                                </strong>
                            </div>
                        ) : (
                            <table className="roles-table">

                                <thead>
                                    <tr>

                                        <th>
                                            {t(
                                                "roles.table.role"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "roles.table.permissions"
                                            )}
                                        </th>

                                        <th>
                                            {t(
                                                "roles.table.actions"
                                            )}
                                        </th>

                                    </tr>
                                </thead>


                                <tbody>

                                    {filteredRoles.map(
                                        (role) => (
                                            <tr
                                                key={
                                                    role.id
                                                }
                                            >

                                                <td>

                                                    <div className="roles-person">

                                                        <div className="roles-avatar">
                                                            <Icon
                                                                name="shield"
                                                                size={17}
                                                            />
                                                        </div>

                                                        <div>
                                                            <strong>
                                                                {
                                                                    role.name
                                                                }
                                                            </strong>

                                                            <span>
                                                                #
                                                                {
                                                                    role.id
                                                                }
                                                            </span>
                                                        </div>

                                                    </div>

                                                </td>


                                                <td>

                                                    <div className="roles-permission-summary">

                                                        <span className="roles-permission-count">
                                                            {
                                                                role.permissions?.length ||
                                                                0
                                                            }
                                                        </span>

                                                        <span>
                                                            {t(
                                                                "roles.values.permissions"
                                                            )}
                                                        </span>

                                                    </div>
                                                </td>


                                                <td>

                                                    <div className="roles-actions">

                                                        <button
                                                            type="button"
                                                            className="roles-icon-button"
                                                            onClick={() =>
                                                                handleEdit(
                                                                    role
                                                                )
                                                            }
                                                            title={t(
                                                                "roles.actions.edit"
                                                            )}
                                                        >
                                                            <Icon
                                                                name="edit"
                                                                size={17}
                                                            />
                                                        </button>


                                                        <button
                                                            type="button"
                                                            className="roles-icon-button roles-icon-button--danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    role
                                                                )
                                                            }
                                                            title={t(
                                                                "roles.actions.delete"
                                                            )}
                                                        >
                                                            <Icon
                                                                name="trash"
                                                                size={17}
                                                            />
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>
                                        )
                                    )}

                                </tbody>

                            </table>
                        )}

                    </div>

                </section>

            </div>


            {showForm && (
                <div
                    className="roles-modal-overlay"
                    onMouseDown={(event) => {
                        if (
                            event.target ===
                            event.currentTarget
                        ) {
                            resetForm();
                        }
                    }}
                >

                    <div className="roles-modal">

                        <div className="roles-modal-header">

                            <div>

                                <span className="roles-eyebrow">
                                    {editingRole
                                        ? t(
                                              "roles.modal.editRole"
                                          )
                                        : t(
                                              "roles.modal.createRole"
                                          )}
                                </span>
                                <h2>
                                    {editingRole
                                        ? editingRole.name
                                        : t(
                                              "roles.modal.newRole"
                                          )}
                                </h2>

                                <p>
                                    {t(
                                        "roles.modal.description"
                                    )}
                                </p>

                            </div>


                            <button
                                type="button"
                                className="roles-modal-close"
                                onClick={resetForm}
                                aria-label={t(
                                    "roles.actions.close"
                                )}
                            >
                                <Icon
                                    name="close"
                                    size={20}
                                />
                            </button>

                        </div>


                        <form
                            className="roles-form"
                            onSubmit={handleSubmit}
                        >

                            <label>

                                <span>
                                    {t(
                                        "roles.form.name"
                                    )}
                                </span>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(event) =>
                                        setName(
                                            event.target.value
                                        )
                                    }
                                    placeholder={t(
                                        "roles.form.namePlaceholder"
                                    )}
                                    autoFocus
                                />

                            </label>


                            <div className="roles-permissions">

                                <div className="roles-permissions-header">

                                    <div>
                                        <h3>
                                            {t(
                                                "roles.form.permissions"
                                            )}
                                        </h3>

                                        <p>
                                            {t(
                                                "roles.form.permissionsDescription"
                                            )}
                                        </p>
                                    </div>

                                    <span>
                                        {
                                            permissions.length
                                        }
                                    </span>

                                </div>


                                <div className="roles-permission-groups">

                                    {PERMISSIONS.map(
                                        (group) => (
                                            <div
                                                className="roles-permission-group"
                                                key={
                                                    group.group
                                                }
                                            >
                                                <h4>
                                                    {
                                                        group.group
                                                    }
                                                </h4>


                                                <div className="roles-permission-list">

                                                    {group.permissions.map(
                                                        (
                                                            permission
                                                        ) => (
                                                            <label
                                                                className="roles-permission-item"
                                                                key={
                                                                    permission.key
                                                                }
                                                            >

                                                                <input
                                                                    type="checkbox"
                                                                    checked={permissions.includes(
                                                                        permission.key
                                                                    )}
                                                                    onChange={() =>
                                                                        handlePermissionChange(
                                                                            permission.key
                                                                        )
                                                                    }
                                                                />

                                                                <span className="roles-checkbox">
                                                                    <Icon
                                                                        name="check"
                                                                        size={13}
                                                                    />
                                                                </span>

                                                                <span className="roles-permission-text">

                                                                    <strong>
                                                                        {
                                                                            permission.label
                                                                        }
                                                                    </strong>

                                                                    <small>
                                                                        {
                                                                            permission.key
                                                                        }
                                                                    </small>

                                                                </span>

                                                            </label>
                                                        )
                                                    )}

                                                </div>

                                            </div>
                                        )
                                    )}

                                </div>

                            </div>
                            {error && (
                                <div className="roles-form-error">
                                    {error}
                                </div>
                            )}


                            <div className="roles-modal-footer">

                                <button
                                    type="button"
                                    className="roles-secondary-button"
                                    onClick={resetForm}
                                >
                                    {t(
                                        "roles.actions.cancel"
                                    )}
                                </button>


                                <button
                                    type="submit"
                                    className="roles-primary-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? editingRole
                                            ? t(
                                                  "roles.form.saving"
                                              )
                                            : t(
                                                  "roles.form.creating"
                                              )
                                        : editingRole
                                            ? t(
                                                  "roles.form.saveChanges"
                                              )
                                            : t(
                                                  "roles.form.create"
                                              )}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
}


export default Roles;
