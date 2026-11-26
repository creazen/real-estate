import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { login } from "../../services/auth";
import { useTranslation } from "../../translations/usetranslation";

import "./AdminLogin.css";

function AdminLogin() {

const navigate = useNavigate();
const { t } = useTranslation();

const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

const [showPassword, setShowPassword] = useState(false);

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");


const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setLoading(true);

    try {

        await login(username, password);

        navigate("/dashboard");

    } catch (error) {

        setError(error.message);

    } finally {

        setLoading(false);
    }
};


return (

    <div className="admin-login-page">

        <div className="admin-login-card">

            <div className="admin-login-eyebrow">
                {t("adminLogin.eyebrow")}
            </div>

            <h1>
                {t("adminLogin.title")}
            </h1>

            <p className="admin-login-subtitle">
                {t("adminLogin.subtitle")}
            </p>


            {error && (
                <div className="admin-login-error">
                    {error}
                </div>
            )}


            <form onSubmit={handleSubmit}>

                <div className="admin-login-field">

                    <label htmlFor="username">
                        {t("adminLogin.form.username")}
                    </label>

                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(event) =>
                            setUsername(event.target.value)
                        }
                        required
                        autoComplete="username"
                    />

                </div>


                <div className="admin-login-field">

                    <label htmlFor="password">
                        {t("adminLogin.form.password")}
                    </label>

                    <div className="admin-login-password-wrapper">

                        <input
                            id="password"
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            required
                            autoComplete="current-password"
                        />

                        <button
                            type="button"
                            className="admin-login-password-toggle"
                            onClick={() =>
                                setShowPassword(
                                    (current) => !current
                                )
                            }
                            aria-label={
                                showPassword
                                    ? t("adminLogin.password.hide")
                                    : t("adminLogin.password.show")
                            }
                            title={
                                showPassword
                                    ? t("adminLogin.password.hide")
                                    : t("adminLogin.password.show")
                            }
                        >

                            {showPassword ? (

                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M3 3l18 18"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />

                                    <path
                                        d="M10.6 10.6a2 2 0 0 0 2.8 2.8"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />

                                    <path
                                        d="M9.9 4.3A10.7 10.7 0 0 1 12 4c5.2 0 8.8 4 10 8a12.8 12.8 0 0 1-3.1 5.1"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                    />

                                    <path
                                        d="M6.1 6.1C3.9 7.7 2.6 10 2 12c1.2 4 4.8 8 10 8 1.5 0 2.8-.3 4-.9"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                    />

                                </svg>

                            ) : (

                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >

                                    <path
                                        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    />

                                    <circle
                                        cx="12"
                                        cy="12"
                                        r="3"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    />

                                </svg>

                            )}

                        </button>

                    </div>

                </div>


                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? t("adminLogin.form.signingIn")
                        : t("adminLogin.form.login")
                    }
                </button>

            </form>


            <div className="admin-login-forgot">

                <Link to="/admin/forgot-password">
                    {t("adminLogin.forgotPassword")}
                </Link>

            </div>

        </div>

    </div>
);

}

export default AdminLogin;