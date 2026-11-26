import { useEffect, useState } from "react";
import "./LandingSettings.css";
import {
    apiRequest,
    apiMultipartRequest,
} from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

function LandingSettings() {
    const { t } = useTranslation();

    const [heroTitle, setHeroTitle] = useState("");
    const [heroDescription, setHeroDescription] = useState("");
    const [heroCtaText, setHeroCtaText] = useState("");

    const [facebookUrl, setFacebookUrl] = useState("");
    const [instagramUrl, setInstagramUrl] = useState("");
    const [telegramUrl, setTelegramUrl] = useState("");
    const [whatsappNumber, setWhatsappNumber] = useState("");

    // Existing images returned from backend
    const [logo, setLogo] = useState("");
    const [heroBackground, setHeroBackground] = useState("");
    const [aboutImage, setAboutImage] = useState("");

    // New selected files
    const [logoFile, setLogoFile] = useState(null);
    const [heroBackgroundFile, setHeroBackgroundFile] = useState(null);
    const [aboutImageFile, setAboutImageFile] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const getImageUrl = (url) => {
        if (!url) {
            return "";
        }

        if (url.startsWith("http://") || url.startsWith("https://")) {
            return url;
        }

        if (url.startsWith("/")) {
            return url;
        }

        return url;
    };

    useEffect(() => {
        async function loadSettings() {
            try {
                const data = await apiRequest(
                    "/landing/settings/"
                );
                console.log("PUT response:", data);
                console.log("Hero background after save:", data.hero_background);

                setHeroTitle(data.hero_title || "");
                setHeroDescription(
                    data.hero_description || ""
                );
                setHeroCtaText(
                    data.hero_cta_text || ""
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
                setWhatsappNumber(
                    data.whatsapp_number || ""
                );

                setLogo(data.logo || "");
                setHeroBackground(
                    data.hero_background || ""
                );
                setAboutImage(
                    data.about_image || ""
                );
            } catch {
                setError(
                    t("landingSettings.errors.load")
                );
            } finally {
                setLoading(false);
            }
        }

        loadSettings();
    }, []);

    const handleLogoChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        setLogoFile(file);
    };

    const handleHeroBackgroundChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        setHeroBackgroundFile(file);
    };

    const handleAboutImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        setAboutImageFile(file);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage("");
        setError("");
        setSaving(true);

        try {
            const formData = new FormData();

            formData.append(
                "hero_title",
                heroTitle
            );

            formData.append(
                "hero_description",
                heroDescription
            );

            formData.append(
                "hero_cta_text",
                heroCtaText
            );
                formData.append(
                "whatsapp_number",
                whatsappNumber
            );

            formData.append(
                "facebook_url",
                facebookUrl
            );

            formData.append(
                "instagram_url",
                instagramUrl
            );

            formData.append(
                "telegram_url",
                telegramUrl
            );

            if (logoFile) {
                formData.append(
                    "logo",
                    logoFile
                );
            }

            if (heroBackgroundFile) {
                formData.append(
                    "hero_background",
                    heroBackgroundFile
                );
            }

            if (aboutImageFile) {
                formData.append(
                    "about_image",
                    aboutImageFile
                );
            }

            const data = await apiMultipartRequest(
                "/landing/settings/",
                {
                    method: "PUT",
                    body: formData,
                }
            );

            // Update existing image URLs from response
            if (data.logo !== undefined) {
                setLogo(data.logo || "");
            }

            if (
                data.hero_background !== undefined
            ) {
                setHeroBackground(
                    data.hero_background || ""
                );
            }

            if (data.about_image !== undefined) {
                setAboutImage(
                    data.about_image || ""
                );
            }

            // New files are now saved
            setLogoFile(null);
            setHeroBackgroundFile(null);
            setAboutImageFile(null);

            // Reset file inputs
            const fileInputs =
                document.querySelectorAll(
                    ".landing-settings-image-input"
                );

            fileInputs.forEach((input) => {
                input.value = "";
            });

            setMessage(
                t("landingSettings.messages.success")
            );
        } catch (error) {
            setError(
                error.message ||
                t("landingSettings.errors.save")
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="landing-settings-page">
                <p>
                    {t("landingSettings.loading")}
                </p>
            </div>
        );
    }

    const logoPreview = logoFile
        ? URL.createObjectURL(logoFile)
        : getImageUrl(logo);

    const heroBackgroundPreview =
        heroBackgroundFile
            ? URL.createObjectURL(
                  heroBackgroundFile
              )
            : getImageUrl(heroBackground);

    const aboutImagePreview = aboutImageFile
        ? URL.createObjectURL(aboutImageFile)
        : getImageUrl(aboutImage);

    return (
        <div className="landing-settings-page">

            {/* Page Header */}

            <div className="landing-settings-header">
                <span>
                    {t("landingSettings.page.label")}
                </span>

                <h1>
                    {t("landingSettings.page.title")}
                </h1>

                <p>
                    {t(
                        "landingSettings.page.description"
                    )}
                </p>
            </div>


            {/* Hero Section */}

            <section className="landing-settings-section">

                <div className="landing-settings-section-header">

                    <h2>
                        {t("landingSettings.hero.title")}
                    </h2>

                    <p>
                        {t(
                            "landingSettings.hero.description"
                        )}
                    </p>

                </div>


                <div className="landing-settings-field">
                      <label htmlFor="hero-title">
                        {t(
                            "landingSettings.fields.heroTitle"
                        )}
                    </label>

                    <input
                        id="hero-title"
                        type="text"
                        value={heroTitle}
                        onChange={(event) =>
                            setHeroTitle(
                                event.target.value
                            )
                        }
                        placeholder={t(
                            "landingSettings.placeholders.heroTitle"
                        )}
                    />

                </div>


                <div className="landing-settings-field">

                    <label htmlFor="hero-description">
                        {t(
                            "landingSettings.fields.heroDescription"
                        )}
                    </label>

                    <textarea
                        id="hero-description"
                        value={heroDescription}
                        onChange={(event) =>
                            setHeroDescription(
                                event.target.value
                            )
                        }
                        placeholder={t(
                            "landingSettings.placeholders.heroDescription"
                        )}
                        rows="5"
                    />

                </div>


                <div className="landing-settings-field">

                    <label htmlFor="hero-cta-text">
                        {t(
                            "landingSettings.fields.heroCta"
                        )}
                    </label>

                    <input
                        id="hero-cta-text"
                        type="text"
                        value={heroCtaText}
                        onChange={(event) =>
                            setHeroCtaText(
                                event.target.value
                            )
                        }
                        placeholder={t(
                            "landingSettings.placeholders.heroCta"
                        )}
                    />

                </div>

            </section>


            {/* Website Images */}

            <section className="landing-settings-section">

                <div className="landing-settings-section-header">

                    <h2>
                        {t(
                            "landingSettings.images.title"
                        )}
                    </h2>

                    <p>
                        {t(
                            "landingSettings.images.description"
                        )}
                    </p>

                </div>


                {/* Logo */}

                <div className="landing-settings-field">

                    <label htmlFor="landing-logo">
                        {t(
                            "landingSettings.fields.logo"
                        )}
                    </label>

                    {logoPreview && (
                        <div className="landing-settings-image-preview">
                            <img
                                src={logoPreview}
                                alt={t(
                                    "landingSettings.fields.logo"
                                )}
                            />
                        </div>
                    )}

                    <input
                        id="landing-logo"
                        className="landing-settings-image-input"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                    />

                    <span>
                        {t(
                            "landingSettings.help.logo"
                        )}
                    </span>

                </div>


                {/* Hero Background */}
                  <div className="landing-settings-field">

                    <label htmlFor="hero-background">
                        {t(
                            "landingSettings.fields.heroBackground"
                        )}
                    </label>

                    {heroBackgroundPreview && (
                        <div className="landing-settings-image-preview">
                            <img
                                src={heroBackgroundPreview}
                                alt={t(
                                    "landingSettings.fields.heroBackground"
                                )}
                            />
                        </div>
                    )}

                    <input
                        id="hero-background"
                        className="landing-settings-image-input"
                        type="file"
                        accept="image/*"
                        onChange={
                            handleHeroBackgroundChange
                        }
                    />

                    <span>
                        {t(
                            "landingSettings.help.heroBackground"
                        )}
                    </span>

                </div>


                {/* About Image */}

                <div className="landing-settings-field">

                    <label htmlFor="about-image">
                        {t(
                            "landingSettings.fields.aboutImage"
                        )}
                    </label>

                    {aboutImagePreview && (
                        <div className="landing-settings-image-preview">
                            <img
                                src={aboutImagePreview}
                                alt={t(
                                    "landingSettings.fields.aboutImage"
                                )}
                            />
                        </div>
                    )}

                    <input
                        id="about-image"
                        className="landing-settings-image-input"
                        type="file"
                        accept="image/*"
                        onChange={
                            handleAboutImageChange
                        }
                    />

                    <span>
                        {t(
                            "landingSettings.help.aboutImage"
                        )}
                    </span>

                </div>

            </section>


            {/* Contact Information */}

            <section className="landing-settings-section">

                <div className="landing-settings-section-header">

                    <h2>
                        {t(
                            "landingSettings.contact.title"
                        )}
                    </h2>

                    <p>
                        {t(
                            "landingSettings.contact.description"
                        )}
                    </p>

                </div>


                <form onSubmit={handleSubmit}>

                    {/* WhatsApp */}

                    <div className="landing-settings-field">

                        <label htmlFor="whatsapp-number">
                            {t(
                                "landingSettings.fields.whatsapp"
                            )}
                        </label>

                        <input
                            id="whatsapp-number"
                            type="text"
                            value={whatsappNumber}
                            onChange={(event) =>
                                setWhatsappNumber(
                                    event.target.value
                                )
                            }
                            placeholder="+201001234567"
                            dir="ltr"
                        />
                          <span>
                            {t(
                                "landingSettings.help.whatsapp"
                            )}
                        </span>

                    </div>


                    {/* Facebook */}

                    <div className="landing-settings-field">

                        <label htmlFor="facebook-url">
                            {t(
                                "landingSettings.fields.facebook"
                            )}
                        </label>

                        <input
                            id="facebook-url"
                            type="url"
                            value={facebookUrl}
                            onChange={(event) =>
                                setFacebookUrl(
                                    event.target.value
                                )
                            }
                            placeholder="https://facebook.com/yourpage"
                            dir="ltr"
                        />

                        <span>
                            {t(
                                "landingSettings.help.facebook"
                            )}
                        </span>

                    </div>


                    {/* Instagram */}

                    <div className="landing-settings-field">

                        <label htmlFor="instagram-url">
                            {t(
                                "landingSettings.fields.instagram"
                            )}
                        </label>

                        <input
                            id="instagram-url"
                            type="url"
                            value={instagramUrl}
                            onChange={(event) =>
                                setInstagramUrl(
                                    event.target.value
                                )
                            }
                            placeholder="https://instagram.com/youraccount"
                            dir="ltr"
                        />

                        <span>
                            {t(
                                "landingSettings.help.instagram"
                            )}
                        </span>

                    </div>


                    {/* Telegram */}

                    <div className="landing-settings-field">

                        <label htmlFor="telegram-url">
                            {t(
                                "landingSettings.fields.telegram"
                            )}
                        </label>

                        <input
                            id="telegram-url"
                            type="url"
                            value={telegramUrl}
                            onChange={(event) =>
                                setTelegramUrl(
                                    event.target.value
                                )
                            }
                            placeholder="https://t.me/yourchannel"
                            dir="ltr"
                        />

                        <span>
                            {t(
                                "landingSettings.help.telegram"
                            )}
                        </span>

                    </div>


                    {/* Messages */}

                    {message && (
                        <div className="landing-settings-success">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="landing-settings-error">
                            {error}
                        </div>
                    )}


                    {/* Save */}
                      <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving
                            ? t(
                                  "landingSettings.buttons.saving"
                              )
                            : t(
                                  "landingSettings.buttons.save"
                              )}
                    </button>

                </form>

            </section>

        </div>
    );
}

export default LandingSettings;