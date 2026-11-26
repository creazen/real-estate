import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./NotFound.css";

import { useTranslation } from "../../translations/usetranslation";

function NotFound() {
    const { t } = useTranslation();

    return (
        <main className="error-page">
            <div className="error-card">
                <div className="error-code">
                    404
                </div>

                <span className="error-eyebrow">
                    {t("errors.notFound.label")}
                </span>

                <h1>
                    {t("errors.notFound.title")}
                </h1>

                <p>
                    {t("errors.notFound.description")}
                </p>

                <Link
                    to="/"
                    className="error-home-button"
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

export default NotFound;