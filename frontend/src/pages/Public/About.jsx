import { useEffect, useState } from "react";

import "./About.css";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

function AboutUs() {

    const { t } = useTranslation();

    const [aboutImage, setAboutImage] = useState("");

    useEffect(() => {
        async function loadLandingSettings() {
            try {
                const data = await apiRequest("/landing/settings/");

                setAboutImage(data.about_image || "");
            } catch (error) {
                console.error(
                    "Failed to load landing settings:",
                    error
                );
            }
        }

        loadLandingSettings();
    }, []);

    function getImageUrl(image) {

        if (!image) {
            return "";
        }

        if (image.startsWith("http")) {
            return image;
        }

        return image;
    }

    const aboutImageUrl = getImageUrl(aboutImage);

    return (

        <main className="about-page">

            {/* Hero */}

            <section className="about-hero">

                <span>
                    {t("about.heroLabel")}
                </span>

                <h1>
                    {t("about.heroTitle")}
                </h1>

                <p>
                    {t("about.heroDescription")}
                </p>

            </section>


            {/* What We Do */}

            <section className="about-section">

                <div className="about-section-heading">

                    <span>
                        {t("about.whatWeDoLabel")}
                    </span>

                    <h2>
                        {t("about.whatWeDoTitle")}
                    </h2>

                </div>


                <div
                    className={
                        aboutImageUrl
                            ? "about-content about-content-with-image"
                            : "about-content"
                    }
                >

                    <div className="about-text">

                        <p>
                            {t("about.whatWeDoParagraphOne")}
                        </p>

                        <p>
                            {t("about.whatWeDoParagraphTwo")}
                        </p>

                    </div>


                    {aboutImageUrl && (

                        <div className="about-image">

                            <img
                                src={aboutImageUrl}
                                alt={t("about.whatWeDoTitle")}
                            />

                        </div>

                    )}

                </div>

            </section>


            {/* Values */}

            <section className="about-values">

                <div className="about-value">

                    <span>
                        01
                    </span>

                    <h3>
                        {t("about.values.understand.title")}
                    </h3>

                    <p>
                        {t("about.values.understand.description")}
                    </p>

                </div>


                <div className="about-value">

                    <span>
                        02
                    </span>

                    <h3>
                        {t("about.values.connect.title")}
                    </h3>

                    <p>
                        {t("about.values.connect.description")}
                    </p>

                </div>


                <div className="about-value">

                    <span>
                        03
                    </span>

                    <h3>
                        {t("about.values.followUp.title")}
                    </h3>

                    <p>
                        {t("about.values.followUp.description")}
                    </p>

                </div>

            </section>


            {/* Contact */}

            <section className="about-contact">
                <span>
                    {t("about.contactLabel")}
                </span>

                <h2>
                    {t("about.contactTitle")}
                </h2>

            </section>

        </main>

    );

}

export default AboutUs;