import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

import "./AcceptInvitation.css";


function AcceptInvitation() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [invitation, setInvitation] = useState(null);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const token = new URLSearchParams(
        window.location.search
    ).get("token");


    useEffect(() => {
        async function fetchInvitation() {
            if (!token) {
                setError(
                    t(
                        "acceptInvitation.errors.tokenMissing"
                    )
                );
                setLoading(false);
                return;
            }

            try {
                const data = await apiRequest(
                    `/accounts/invitations/${token}/`
                );

                setInvitation(data);

            } catch (err) {
                setError(
                    err.message ||
                    t(
                        "acceptInvitation.errors.invalidInvitation"
                    )
                );

            } finally {
                setLoading(false);
            }
        }

        fetchInvitation();
    }, [token]);


    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!username.trim()) {
            setError(
                t(
                    "acceptInvitation.errors.usernameRequired"
                )
            );
            return;
        }

        if (!password) {
            setError(
                t(
                    "acceptInvitation.errors.passwordRequired"
                )
            );
            return;
        }

        try {
            setError("");

            await apiRequest(
                "/accounts/invitations/accept/",
                {
                    method: "POST",
                    body: {
                        token,
                        username: username.trim(),
                        password,
                    },
                }
            );

            setSuccess(true);

            setTimeout(() => {
                navigate("/admin/login");
            }, 2000);

        } catch (err) {
            setError(
                err.message ||
                t(
                    "acceptInvitation.errors.createAccount"
                )
            );
        }
    };


    /* ==========================================
       Loading
    ========================================== */

    if (loading) {
        return (
            <div className="accept-invitation-page">

                <div className="accept-invitation-card accept-invitation-loading">

                    <div className="accept-invitation-spinner" />

                    <p>
                        {t(
                            "acceptInvitation.states.loading"
                        )}
                    </p>

                </div>

            </div>
        );
    }


    /* ==========================================
       Invalid Invitation
    ========================================== */

    if (error && !invitation) {
        return (
            <div className="accept-invitation-page">

                <div className="accept-invitation-card">

                    <div className="accept-invitation-state-icon">
                        !
                    </div>

                    <span className="accept-invitation-eyebrow">
                        {t(
                            "acceptInvitation.states.invitation"
                        )}
                    </span>
                    <h1>
                        {t(
                            "acceptInvitation.states.invitation"
                        )}
                    </h1>

                    <div className="accept-invitation-error">
                        {error}
                    </div>

                </div>

            </div>
        );
    }


    /* ==========================================
       Success
    ========================================== */

    if (success) {
        return (
            <div className="accept-invitation-page">

                <div className="accept-invitation-card accept-invitation-success">

                    <div className="accept-invitation-success-icon">
                        ✓
                    </div>

                    <span className="accept-invitation-eyebrow">
                        {t(
                            "acceptInvitation.eyebrow"
                        )}
                    </span>

                    <h1>
                        {t(
                            "acceptInvitation.success.title"
                        )}
                    </h1>

                    <p>
                        {t(
                            "acceptInvitation.success.description"
                        )}
                    </p>

                    <span className="accept-invitation-redirect">
                        {t(
                            "acceptInvitation.success.redirect"
                        )}
                    </span>

                </div>

            </div>
        );
    }


    /* ==========================================
       Main
    ========================================== */

    return (
        <div className="accept-invitation-page">

            <div className="accept-invitation-card">

                {/* Header */}

                <div className="accept-invitation-header">

                    <span className="accept-invitation-eyebrow">
                        {t(
                            "acceptInvitation.eyebrow"
                        )}
                    </span>

                    <h1>
                        {t(
                            "acceptInvitation.title"
                        )}
                    </h1>

                    <p>
                        {t(
                            "acceptInvitation.description"
                        )}
                    </p>

                </div>


                {/* Invitation Details */}

                <div className="accept-invitation-details">

                    <div className="accept-invitation-details-header">
                        <h2>
                            {t(
                                "acceptInvitation.invitation.title"
                            )}
                        </h2>
                    </div>


                    <div className="accept-invitation-detail">

                        <span>
                            {t(
                                "acceptInvitation.invitation.email"
                            )}
                        </span>

                        <strong>
                            {invitation.email}
                        </strong>

                    </div>


                    <div className="accept-invitation-detail">

                        <span>
                            {t(
                                "acceptInvitation.invitation.role"
                            )}
                        </span>

                        <strong>
                            {invitation.role}
                        </strong>

                    </div>


                    <div className="accept-invitation-detail">

                        <span>
                            {t(
                                "acceptInvitation.invitation.expires"
                            )}
                        </span>
                        <strong>
                            {invitation.expires_at
                                ? new Date(
                                    invitation.expires_at
                                ).toLocaleString()
                                : "—"}
                        </strong>

                    </div>

                </div>


                {/* Form */}

                <form
                    className="accept-invitation-form"
                    onSubmit={handleSubmit}
                >

                    <div className="accept-invitation-form-group">

                        <label htmlFor="username">
                            {t(
                                "acceptInvitation.form.username"
                            )}
                        </label>

                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(event) =>
                                setUsername(
                                    event.target.value
                                )
                            }
                            placeholder={t(
                                "acceptInvitation.form.usernamePlaceholder"
                            )}
                            autoComplete="username"
                        />

                    </div>


                    <div className="accept-invitation-form-group">

                        <label htmlFor="password">
                            {t(
                                "acceptInvitation.form.password"
                            )}
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) =>
                                setPassword(
                                    event.target.value
                                )
                            }
                            placeholder={t(
                                "acceptInvitation.form.passwordPlaceholder"
                            )}
                            autoComplete="new-password"
                        />

                    </div>


                    {error && (
                        <div className="accept-invitation-error">
                            {error}
                        </div>
                    )}


                    <button
                        type="submit"
                        className="accept-invitation-button"
                    >
                        {t(
                            "acceptInvitation.form.createAccount"
                        )}
                    </button>

                </form>

            </div>

        </div>
    );
}


export default AcceptInvitation;