import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

import "./ResetPassword.css";

function ResetPassword() {

const [searchParams] = useSearchParams();
const navigate = useNavigate();
const { t } = useTranslation();

const uid = searchParams.get("uid");
const token = searchParams.get("token");

const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");


const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setSuccess("");

    if (!uid || !token) {

        setError(
            t("resetPassword.errors.invalidLink")
        );

        return;
    }

    if (password !== confirmPassword) {

        setError(
            t("resetPassword.errors.passwordMismatch")
        );

        return;
    }

    setLoading(true);

    try {

        const response = await apiRequest(
            "/accounts/password-reset/confirm/",
            {
                method: "POST",
                body: {
                    uid,
                    token,
                    new_password: password,
                },
            }
        );

        setSuccess(
            response.detail ||
            t("resetPassword.success")
        );

        setPassword("");
        setConfirmPassword("");

        setTimeout(() => {
            navigate("/admin/login");
        }, 2000);

    } catch (error) {

        setError(error.message);

    } finally {

        setLoading(false);
    }
};


return (

    <div className="reset-password-page">

        <div className="reset-password-card">

            <div className="reset-password-eyebrow">
                {t("resetPassword.eyebrow")}
            </div>

            <h1>
                {t("resetPassword.title")}
            </h1>

            <p className="reset-password-subtitle">
                {t("resetPassword.subtitle")}
            </p>


            {error && (
                <div className="reset-password-error">
                    {error}
                </div>
            )}


            {success && (
                <div className="reset-password-success">
                    {success}
                </div>
            )}


            <form onSubmit={handleSubmit}>

                <div className="reset-password-field">

                    <label htmlFor="password">
                        {t("resetPassword.form.newPassword")}
                    </label>

                    <div className="reset-password-password-wrapper">

                        <input
                            id="password"
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            value={password}
                            onChange={(event) =>
                                setPassword(
                                    event.target.value
                                )
                            }
                            minLength={8}
                            required
                            autoComplete="new-password"
                        />

                        <button
                            type="button"
                            className="reset-password-toggle"
                            onClick={() =>
                                setShowPassword(
                                    (current) => !current
                                )
                            }
                            aria-label={
                                showPassword
                                    ? t("resetPassword.password.hide")
                                    : t("resetPassword.password.show")
                            }
                            title={
                                showPassword
                                    ? t("resetPassword.password.hide")
                                    : t("resetPassword.password.show")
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


                <div className="reset-password-field">

                    <label htmlFor="confirm-password">
                        {t("resetPassword.form.confirmPassword")}
                    </label>

                    <div className="reset-password-password-wrapper">
                        <input
                            id="confirm-password"
                            type={
                                showConfirmPassword
                                    ? "text"
                                    : "password"
                            }
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(
                                    event.target.value
                                )
                            }
                            minLength={8}
                            required
                            autoComplete="new-password"
                        />

                        <button
                            type="button"
                            className="reset-password-toggle"
                            onClick={() =>
                                setShowConfirmPassword(
                                    (current) => !current
                                )
                            }
                            aria-label={
                                showConfirmPassword
                                    ? t("resetPassword.password.hide")
                                    : t("resetPassword.password.show")
                            }
                            title={
                                showConfirmPassword
                                    ? t("resetPassword.password.hide")
                                    : t("resetPassword.password.show")
                            }
                        >

                            {showConfirmPassword ? (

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
                    disabled={loading || !!success}
                >
                    {loading
                        ? t("resetPassword.form.resetting")
                        : t("resetPassword.form.resetPassword")
                    }
                </button>

            </form>


            <div className="reset-password-back">

                <Link to="/admin/login">
                    {t("resetPassword.backToLogin")}
                </Link>

            </div>

        </div>

    </div>
);

}

export default ResetPassword;