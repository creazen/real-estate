import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./home.css";

import { apiRequest } from "../../services/api";
import { getWebsiteServices } from "../../services/websiteServices";
import { useTranslation } from "../../translations/usetranslation";

function Home() {

    const { t } = useTranslation();

    const [heroBackground, setHeroBackground] = useState("");

    const [buyingEnabled, setBuyingEnabled] = useState(false);
    const [sellingEnabled, setSellingEnabled] = useState(false);


    /* =========================================
       Landing Settings
    ========================================= */

    useEffect(() => {

        async function loadLandingSettings() {

            try {

                const data = await apiRequest(
                    "/landing/settings/"
                );

                console.log("Landing settings:", data);
                console.log(
                    "Hero background:",
                    data.hero_background
                );

                setHeroBackground(
                    data.hero_background || ""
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
       Image URL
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


    const heroImageUrl = getImageUrl(
        heroBackground
    );


    return (

        <main className="home-page">


            {/* =========================================
                Hero
            ========================================= */}

            <section className="home-hero">

                <div className="home-hero-content">

                    <span className="home-hero-label">
                        {t("home.heroLabel")}
                    </span>

                    <h1>
                        {t("home.heroTitle")}
                    </h1>

                    <p>
                        {t("home.heroDescription")}
                    </p>


                    <div className="home-hero-actions">

                        {buyingEnabled && (

                            <Link
                                to="/find-property"
                                className="home-primary-button"
                            >
                                {t(
                                    "home.navigation.findProperty"
                                )}
                            </Link>

                        )}


                        {sellingEnabled && (

                            <Link
                                to="/sell-property"
                                className="home-secondary-button"
                            >
                                {t(
                                    "home.navigation.sellProperty"
                                )}
                            </Link>
                        )}

                    </div>

                </div>


                {/* =========================================
                    Hero Image
                ========================================= */}

                {heroImageUrl && (

                    <div className="home-hero-image">

                        <img
                            src={heroImageUrl}
                            alt="Hero"
                            style={{
                                width: "100%",
                                height: "400px",
                                objectFit: "cover",
                                display: "block",
                            }}
                        />

                    </div>

                )}

            </section>


            {/* =========================================
                Introduction
            ========================================= */}

            <section className="home-section">

                <div className="home-section-heading">

                    <span>
                        {t("home.introductionLabel")}
                    </span>

                    <h2>
                        {t("home.introductionTitle")}
                    </h2>

                </div>


                <div className="home-section-content">

                    <p>
                        {t(
                            "home.introductionDescription"
                        )}
                    </p>

                </div>

            </section>


            {/* =========================================
                Why Choose Us
            ========================================= */}

            <section className="home-values">

                <div className="home-value">

                    <span>
                        01
                    </span>

                    <h3>
                        {t("home.values.first.title")}
                    </h3>

                    <p>
                        {t(
                            "home.values.first.description"
                        )}
                    </p>

                </div>


                <div className="home-value">

                    <span>
                        02
                    </span>

                    <h3>
                        {t("home.values.second.title")}
                    </h3>

                    <p>
                        {t(
                            "home.values.second.description"
                        )}
                    </p>

                </div>


                <div className="home-value">

                    <span>
                        03
                    </span>

                    <h3>
                        {t("home.values.third.title")}
                    </h3>

                    <p>
                        {t(
                            "home.values.third.description"
                        )}
                    </p>

                </div>

            </section>


            {/* =========================================
                CTA
            ========================================= */}

            <section className="home-contact">

                <span>
                    {t("home.contactLabel")}
                </span>

                <h2>
                    {t("home.contactTitle")}
                </h2>

                <p>
                    {t("home.contactDescription")}
                </p>

            </section>

        </main>

    );

}

export default Home;