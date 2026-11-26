import { useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

import "./ForgetPassword.css";

function ForgotPassword() {

const { t } = useTranslation();

const [email, setEmail] = useState("");

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");


const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {

        const response = await apiRequest(
            "/accounts/password-reset/",
            {
                method: "POST",
                body: {
                    email,
                },
            }
        );

        setSuccess(
            response.detail ||
            t("forgotPassword.success")
        );

        setEmail("");

    } catch (error) {

        setError(error.message);

    } finally {

        setLoading(false);
    }
};


return (

    <div className="forgot-password-page">

        <div className="forgot-password-card">

            <div className="forgot-password-eyebrow">
                {t("forgotPassword.eyebrow")}
            </div>

            <h1>
                {t("forgotPassword.title")}
            </h1>

            <p className="forgot-password-subtitle">
                {t("forgotPassword.subtitle")}
            </p>


            {error && (
                <div className="forgot-password-error">
                    {error}
                </div>
            )}


            {success && (
                <div className="forgot-password-success">
                    {success}
                </div>
            )}


            <form onSubmit={handleSubmit}>

                <div className="forgot-password-field">

                    <label htmlFor="email">
                        {t("forgotPassword.form.email")}
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                        autoComplete="email"
                    />

                </div>


                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? t("forgotPassword.form.sending")
                        : t("forgotPassword.form.sendResetLink")
                    }
                </button>

            </form>


            <div className="forgot-password-back">

                <Link to="/admin/login">
                    {t("forgotPassword.backToLogin")}
                </Link>

            </div>

        </div>

    </div>
);

}

export default ForgotPassword;