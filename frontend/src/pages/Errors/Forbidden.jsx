import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./Forbidden.css";

import { useTranslation } from "../../translations/usetranslation";

function Forbidden() {
    const { t } = useTranslation();

    return (
        <main className="forbidden-page">
            <div className="forbidden-card">
                <div className="forbidden-code">
                    403
                </div>

                <span className="forbidden-eyebrow">
                    {t("errors.forbidden.label")}
                </span>

                <h1>
                    {t("errors.forbidden.title")}
                </h1>

                <p>
                    {t("errors.forbidden.description")}
                </p>

                <Link
                    to="/"
                    className="forbidden-home-button"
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

export default Forbidden;