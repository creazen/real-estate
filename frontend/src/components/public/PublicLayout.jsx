import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./PublicLayout.css";

import { getWebsiteServices } from "../../services/websiteServices";
import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";
import { useLanguage } from "../../context/useLanguage";

import {
    FaWhatsapp,
    FaFacebook,
    FaInstagram,
    FaTelegram,
} from "react-icons/fa";


function PublicLayout({ children }) {

    const { t } = useTranslation();
    const { language, toggleLanguage } = useLanguage();


    const [buyingEnabled, setBuyingEnabled] = useState(false);
    const [sellingEnabled, setSellingEnabled] = useState(false);

    const [whatsappNumber, setWhatsappNumber] = useState("");
    const [facebookUrl, setFacebookUrl] = useState("");
    const [instagramUrl, setInstagramUrl] = useState("");
    const [telegramUrl, setTelegramUrl] = useState("");

    const [logoUrl, setLogoUrl] = useState("");


    /* =========================================
       Website Services
    ========================================= */

    useEffect(() => {

        async function loadWebsiteServices() {

            try {

                const data = await getWebsiteServices();

                setBuyingEnabled(
                    Boolean(data.buying_enabled)
                );

                setSellingEnabled(
                    Boolean(data.selling_enabled)
                );

            } catch (error) {

                console.error(
                    "Failed to load website services:",
                    error
                );

            }

        }

        loadWebsiteServices();

    }, []);


    /* =========================================
       Landing Settings
    ========================================= */

    useEffect(() => {

        async function loadLandingSettings() {

            try {

                const data = await apiRequest(
                    "/landing/settings/"
                );

                setLogoUrl(
                    data.logo || ""
                );

                setWhatsappNumber(
                    data.whatsapp_number || ""
                );

                setFacebookUrl(
                    data.facebook_url || ""
                );

                setInstagramUrl(
                    data.instagram_url || ""
                );

                setTelegramUrl(
                    data.telegram_url || ""
                );

            } catch (error) {

                console.error(
                    "Failed to load landing settings:",
                    error
                );

            }

        }

        loadLandingSettings();

    }, []);


    /* =========================================
       Helpers
    ========================================= */

    function getImageUrl(image) {

        if (!image) {
            return "";
        }

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        return image;
    }


    const whatsappUrl = whatsappNumber
        ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`
        : null;


    /* =========================================
       Logo
    ========================================= */

    function renderLogo() {

        if (logoUrl) {

            const fullLogoUrl =
                getImageUrl(logoUrl);

            return (
                <img
                    src={fullLogoUrl}
                    alt="DAAR Real Estate"
                    className="public-custom-logo"
                />
            );

        }


        return (
            <div className="public-logo-default">

                <span className="public-logo-mark">
                    <span></span>
                </span>

                <span className="public-logo-text">

                    <strong>
                        DAAR
                    </strong>
                    <small>
                        real estate
                    </small>

                </span>

            </div>
        );

    }


    return (

        <div className="public-layout">


            {/* =========================================
                HEADER
            ========================================= */}

            <header className="public-header">

                <div className="public-header-container">


                    {/* Logo */}

                    <Link
                        to="/"
                        className="public-logo"
                    >
                        {renderLogo()}
                    </Link>


                    {/* Navigation */}

                    <nav className="public-nav">

                        <Link to="/">
                            {t(
                                "publicLayout.navigation.home"
                            )}
                        </Link>


                        <Link to="/about">
                            {t(
                                "publicLayout.navigation.about"
                            )}
                        </Link>


                        {sellingEnabled && (

                            <Link to="/sell-property">

                                {t(
                                    "publicLayout.navigation.sellProperty"
                                )}

                            </Link>

                        )}


                        {buyingEnabled && (

                            <Link to="/find-property">

                                {t(
                                    "publicLayout.navigation.findProperty"
                                )}

                            </Link>

                        )}


                        {buyingEnabled && (

                            <Link to="/available-properties">

                                {t(
                                    "publicLayout.navigation.availableProperties"
                                )}

                            </Link>

                        )}

                    </nav>


                    {/* Language */}

                    <button
                        type="button"
                        className="public-language"
                        onClick={toggleLanguage}
                    >

                        {language === "en"
                            ? "العربية"
                            : "English"}

                    </button>

                </div>

            </header>


            {/* =========================================
                CONTENT
            ========================================= */}

            <main className="public-content">

                {children}

            </main>


            {/* =========================================
                FOOTER
            ========================================= */}

            <footer className="public-footer">

                <div className="public-footer-container">


                    {/* Brand */}

                    <div className="public-footer-brand">

                        <Link
                            to="/"
                            className="public-logo"
                        >
                            {renderLogo()}
                        </Link>


                        <p>
                            {t(
                                "publicLayout.footer.description"
                            )}
                        </p>

                    </div>


                    {/* Social */}

                    <div className="public-footer-social">


                        {whatsappUrl && (

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t(
                                    "publicLayout.social.whatsapp"
                                )}
                                title={t(
                                    "publicLayout.social.whatsapp"
                                )}
                            >

                                <FaWhatsapp />

                            </a>

                        )}


                        {facebookUrl && (

                            <a
                                href={facebookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t(
                                    "publicLayout.social.facebook"
                                )}
                                title={t(
                                    "publicLayout.social.facebook"
                                )}
                            >

                                <FaFacebook />

                            </a>

                        )}


                        {instagramUrl && (

                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t(
                                    "publicLayout.social.instagram"
                                )}
                                title={t(
                                    "publicLayout.social.instagram"
                                )}
                            >

                                <FaInstagram />

                            </a>

                        )}


                        {telegramUrl && (

                            <a
                                href={telegramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t(
                                    "publicLayout.social.telegram"
                                )}
                                title={t(
                                    "publicLayout.social.telegram"
                                )}
                            >

                                <FaTelegram />

                            </a>

                        )}

                    </div>

                </div>

            </footer>

        </div>

    );

}


export default PublicLayout;