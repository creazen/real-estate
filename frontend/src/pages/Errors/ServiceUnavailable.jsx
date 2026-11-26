import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "./ServiceUnavailable.css";
import { useTranslation } from "../../translations/usetranslation";

function ServiceUnavailable() {
    const { t } = useTranslation();

    return (
        <main className="service-unavailable-page">
            <div className="service-unavailable-card">

                <div className="service-unavailable-code">
                    503
                </div>

                <span className="service-unavailable-eyebrow">
                    {t("errors.serviceUnavailable.label")}
                </span>

                <h1>
                    {t("errors.serviceUnavailable.title")}
                </h1>

                <p>
                    {t("errors.serviceUnavailable.description")}
                </p>

                <Link
                    to="/"
                    className="service-unavailable-home-button"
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

export default ServiceUnavailable;