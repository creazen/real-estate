import { useEffect, useState } from "react";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

import "./Invitations.css";


function Invitations() {
    const { t } = useTranslation();

    const [invitations, setInvitations] = useState([]);
    const [roles, setRoles] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [email, setEmail] = useState("");
    const [roleId, setRoleId] = useState("");
    const [expiresInHours, setExpiresInHours] = useState(48);

    const [submitting, setSubmitting] = useState(false);


    useEffect(() => {
        let cancelled = false;

        async function loadInitialData() {
            setLoading(true);
            setError("");

            try {
                const [
                    invitationsData,
                    rolesData,
                ] = await Promise.all([
                    apiRequest("/accounts/invitations/"),
                    apiRequest("/accounts/roles/"),
                ]);

                if (cancelled) {
                    return;
                }

                setInvitations(
                    Array.isArray(invitationsData)
                        ? invitationsData
                        : invitationsData.results || []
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
                    t("invitations.errors.loadInvitations")
                );

            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadInitialData();

        return () => {
            cancelled = true;
        };
    }, []);


    const handleOpenForm = () => {
        setError("");
        setShowForm(true);
    };


    const handleCloseForm = () => {
        if (submitting) {
            return;
        }

        setError("");
        setShowForm(false);

        setEmail("");
        setRoleId("");
        setExpiresInHours(48);
    };


    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!email.trim()) {
            setError(
                t("invitations.errors.emailRequired")
            );
            return;
        }

        if (!roleId) {
            setError(
                t("invitations.errors.roleRequired")
            );
            return;
        }

        try {
            setSubmitting(true);
            setError("");

            const newInvitation = await apiRequest(
                "/accounts/invitations/",
                {
                    method: "POST",
                    body: {
                        email: email.trim(),
                        role_id: Number(roleId),
                        expires_in_hours: expiresInHours,
                    },
                }
            );

            setInvitations((current) => [
                newInvitation,
                ...current,
            ]);

            setEmail("");
            setRoleId("");
            setExpiresInHours(48);

            setShowForm(false);

        } catch (err) {
            setError(
                err.message ||
                t("invitations.errors.sendInvitation")
            );

        } finally {
            setSubmitting(false);
        }
    };


    const totalInvitations = invitations.length;

    const pendingInvitations = invitations.filter(
        (invitation) => !invitation.used
    ).length;

    const usedInvitations = invitations.filter(
        (invitation) => invitation.used
    ).length;const expiredInvitations = invitations.filter(
        (invitation) => {
            if (invitation.used) {
                return false;
            }

            if (!invitation.expires_at) {
                return false;
            }

            return (
                new Date(invitation.expires_at) <=
                new Date()
            );
        }
    ).length;


    return (
        <div className="invitations-page">

            {/* =========================
                HEADER
            ========================== */}

            <div className="invitations-header">

                <div className="invitations-heading">

                    <span className="invitations-eyebrow">
                        {t("invitations.eyebrow")}
                    </span>

                    <h1>
                        {t("invitations.title")}
                    </h1>

                    <p>
                        {t("invitations.description")}
                    </p>

                </div>

                <button
                    type="button"
                    className="invitations-primary-button"
                    onClick={handleOpenForm}
                >
                    <span className="invitations-button-icon">
                        +
                    </span>

                    {t(
                        "invitations.actions.sendInvitation"
                    )}
                </button>

            </div>


            {/* =========================
                ERROR
            ========================== */}

            {error && (
                <div className="invitations-alert">
                    <span className="invitations-alert-icon">
                        !
                    </span>

                    <span>
                        {error}
                    </span>
                </div>
            )}


            {/* =========================
                STATS
            ========================== */}

            <div className="invitations-stats">

                <div className="invitations-stat-card">

                    <div className="invitations-stat-icon">
                        ✉
                    </div>

                    <div>
                        <span className="invitations-stat-label">
                            {t(
                                "invitations.stats.total"
                            )}
                        </span>

                        <strong>
                            {totalInvitations}
                        </strong>
                    </div>

                </div>


                <div className="invitations-stat-card">

                    <div className="invitations-stat-icon">
                        ◷
                    </div>

                    <div>
                        <span className="invitations-stat-label">
                            {t(
                                "invitations.stats.pending"
                            )}
                        </span>

                        <strong>
                            {pendingInvitations}
                        </strong>
                    </div>

                </div>


                <div className="invitations-stat-card">

                    <div className="invitations-stat-icon">
                        ✓
                    </div>

                    <div>
                        <span className="invitations-stat-label">
                            {t(
                                "invitations.stats.used"
                            )}
                        </span>

                        <strong>
                            {usedInvitations}
                        </strong>
                    </div>

                </div>


                <div className="invitations-stat-card">

                    <div className="invitations-stat-icon">
                        !
                    </div><div>
                        <span className="invitations-stat-label">
                            {t(
                                "invitations.stats.expired"
                            )}
                        </span>

                        <strong>
                            {expiredInvitations}
                        </strong>
                    </div>

                </div>

            </div>


            {/* =========================
                INVITATIONS TABLE
            ========================== */}

            <div className="invitations-card">

                <div className="invitations-card-header">

                    <div>
                        <h2>
                            {t("invitations.title")}
                        </h2>

                        <span>
                            {totalInvitations}
                        </span>
                    </div>

                </div>


                {loading ? (
                    <div className="invitations-state">

                        <div className="invitations-spinner" />

                        <p>
                            {t(
                                "invitations.loading"
                            )}
                        </p>

                    </div>

                ) : invitations.length === 0 ? (
                    <div className="invitations-state">

                        <div className="invitations-empty-icon">
                            ✉
                        </div>

                        <h3>
                            {t(
                                "invitations.empty"
                            )}
                        </h3>

                        <button
                            type="button"
                            className="invitations-secondary-button"
                            onClick={handleOpenForm}
                        >
                            {t(
                                "invitations.actions.sendInvitation"
                            )}
                        </button>

                    </div>

                ) : (
                    <div className="invitations-table-wrapper">

                        <table className="invitations-table">

                            <thead>
                                <tr>

                                    <th>
                                        {t(
                                            "invitations.table.email"
                                        )}
                                    </th>

                                    <th>
                                        {t(
                                            "invitations.table.role"
                                        )}
                                    </th>

                                    <th>
                                        {t(
                                            "invitations.table.status"
                                        )}
                                    </th>

                                    <th>
                                        {t(
                                            "invitations.table.expires"
                                        )}
                                    </th>

                                    <th>
                                        {t(
                                            "invitations.table.actions"
                                        )}
                                    </th>

                                </tr>
                            </thead>


                            <tbody>

                                {invitations.map(
                                    (invitation) => {const isExpired =
                                            !invitation.used &&
                                            invitation.expires_at &&
                                            new Date(
                                                invitation.expires_at
                                            ) <= new Date();

                                        let status =
                                            "pending";

                                        if (
                                            invitation.used
                                        ) {
                                            status = "used";
                                        } else if (
                                            isExpired
                                        ) {
                                            status = "expired";
                                        }

                                        return (
                                            <tr
                                                key={
                                                    invitation.id
                                                }
                                            >

                                                <td>
                                                    <div className="invitations-email">
                                                        <div className="invitations-avatar">
                                                            {invitation.email
                                                                ?.charAt(
                                                                    0
                                                                )
                                                                ?.toUpperCase()}
                                                        </div>

                                                        <span>
                                                            {
                                                                invitation.email
                                                            }
                                                        </span>
                                                    </div>
                                                </td>


                                                <td>
                                                    <span className="invitations-role">
                                                        {
                                                            invitation
                                                                .role
                                                                ?.name || "—"
                                                        }
                                                    </span>
                                                </td>


                                                <td>
                                                    <span
                                                        className={`invitations-status invitations-status-${status}`}
                                                    >
                                                        {
                                                            status ===
                                                            "used"
                                                                ? t(
                                                                    "invitations.status.used"
                                                                )
                                                                : status ===
                                                                  "expired"? t(
                                                                    "invitations.status.expired"
                                                                )
                                                                : t(
                                                                    "invitations.status.pending"
                                                                )
                                                        }
                                                    </span>
                                                </td>


                                                <td>
                                                    <span className="invitations-date">
                                                        {invitation.expires_at
                                                            ? new Date(
                                                                invitation.expires_at
                                                            ).toLocaleString()
                                                            : "—"}
                                                    </span>
                                                </td>


                                                <td>
                                                    <div className="invitations-actions">

                                                        <button
                                                            type="button"
                                                            className="invitations-icon-button"
                                                            aria-label={
                                                                t(
                                                                    "invitations.actions.view"
                                                                )
                                                            }
                                                        >
                                                            {t(
                                                                "invitations.actions.view"
                                                            )}
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>
                                        );
                                    }
                                )}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>


            {/* =========================
                INVITATION FORM MODAL
            ========================== */}

            {showForm && (
                <div
                    className="invitations-modal-overlay"
                    onMouseDown={(event) => {
                        if (
                            event.target ===
                            event.currentTarget
                        ) {
                            handleCloseForm();
                        }
                    }}
                >

                    <div className="invitations-modal">

                        <div className="invitations-modal-header">

                            <div>
                                <span className="invitations-modal-eyebrow">
                                    {t(
                                        "invitations.eyebrow"
                                    )}
                                </span>

                                <h2>
                                    {t(
                                        "invitations.form.title"
                                    )}
                                </h2>
                            </div><button
                                type="button"
                                className="invitations-modal-close"
                                onClick={
                                    handleCloseForm
                                }
                                disabled={submitting}
                                aria-label={
                                    t(
                                        "invitations.actions.cancel"
                                    )
                                }
                            >
                                ×
                            </button>

                        </div>


                        <form
                            className="invitations-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="invitations-form-group">

                                <label htmlFor="invitation-email">
                                    {t(
                                        "invitations.form.email"
                                    )}
                                </label>

                                <input
                                    id="invitation-email"
                                    type="email"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(
                                            event.target.value
                                        )
                                    }
                                    placeholder={t(
                                        "invitations.form.emailPlaceholder"
                                    )}
                                    disabled={
                                        submitting
                                    }
                                />

                            </div>


                            <div className="invitations-form-group">

                                <label htmlFor="invitation-role">
                                    {t(
                                        "invitations.form.role"
                                    )}
                                </label>

                                <select
                                    id="invitation-role"
                                    value={roleId}
                                    onChange={(event) =>
                                        setRoleId(
                                            event.target.value
                                        )
                                    }
                                    disabled={
                                        submitting
                                    }
                                >

                                    <option value="">
                                        {t(
                                            "invitations.form.selectRole"
                                        )}
                                    </option>

                                    {roles.map(
                                        (role) => (
                                            <option
                                                key={
                                                    role.id
                                                }
                                                value={
                                                    role.id
                                                }
                                            >
                                                {
                                                    role.name
                                                }
                                            </option>
                                        )
                                    )}

                                </select>

                            </div><div className="invitations-form-group">

                                <label htmlFor="invitation-expires">
                                    {t(
                                        "invitations.form.expiresIn"
                                    )}
                                </label>

                                <select
                                    id="invitation-expires"
                                    value={
                                        expiresInHours
                                    }
                                    onChange={(event) =>
                                        setExpiresInHours(
                                            Number(
                                                event
                                                    .target
                                                    .value
                                            )
                                        )
                                    }
                                    disabled={
                                        submitting
                                    }
                                >

                                    <option value={24}>
                                        {t(
                                            "invitations.form.hours24"
                                        )}
                                    </option>

                                    <option value={48}>
                                        {t(
                                            "invitations.form.hours48"
                                        )}
                                    </option>

                                    <option value={72}>
                                        {t(
                                            "invitations.form.hours72"
                                        )}
                                    </option>

                                    <option value={168}>
                                        {t(
                                            "invitations.form.days7"
                                        )}
                                    </option>

                                </select>

                            </div>


                            <div className="invitations-modal-footer">

                                <button
                                    type="button"
                                    className="invitations-secondary-button"
                                    onClick={
                                        handleCloseForm
                                    }
                                    disabled={
                                        submitting
                                    }
                                >
                                    {t(
                                        "invitations.actions.cancel"
                                    )}
                                </button>

                                <button
                                    type="submit"
                                    className="invitations-primary-button"
                                    disabled={
                                        submitting
                                    }
                                >
                                    {submitting
                                        ? t(
                                            "invitations.form.sending"
                                        )
                                        : t(
                                            "invitations.form.sendInvitation"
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

export default Invitations;