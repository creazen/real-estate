import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "./ServerError.css";
import { useTranslation } from "../../translations/usetranslation";

function ServerError() {
    const { t } = useTranslation();

    return (
        <main className="server-error-page">
            <div className="server-error-card">

                <div className="server-error-code">
                    500
                </div>

                <span className="server-error-eyebrow">
                    {t("errors.serverError.label")}
                </span>

                <h1>
                    {t("errors.serverError.title")}
                </h1>

                <p>
                    {t("errors.serverError.description")}
                </p>

                <Link
                    to="/"
                    className="server-error-home-button"
                >
                    <span>
                        {t("errors.backToHome")}
                    </span>

                    <FaArrowRight />
                </Link>

            </div>
        </main>
    );
}

export default ServerError;