import { useState } from "react";
import "./SellProperty.css";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

function SellProperty() {
    const { t } = useTranslation();

    const [formData, setFormData] = useState({
        client_name: "",
        client_age: "",
        phone: "",
        current_area: "",
        property_type: "",
        area: "",
        asking_price: "",
        description: "",
    });

    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setSubmitting(true);
        setSubmitted(false);
        setError("");

        try {
            await apiRequest("/requests/sale/", {
                method: "POST",
                body: {
                    client_name: formData.client_name,
                    client_age: Number(formData.client_age),
                    phone: formData.phone,
                    current_area: formData.current_area,
                    property_type: formData.property_type,
                    area: Number(formData.area),
                    asking_price: formData.asking_price,
                    description: formData.description,
                },
            });

            setSubmitted(true);

            setFormData({
                client_name: "",
                client_age: "",
                phone: "",
                current_area: "",
                property_type: "",
                area: "",
                asking_price: "",
                description: "",
            });
        } catch (err) {
            console.error(
                "Failed to submit sale request:",
                err
            );

            setError(
                err.message ||
                t("sellProperty.errors.submit")
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="sell-property-page">

            <section className="request-header">

                <span>
                    {t("sellProperty.heroLabel")}
                </span>

                <h1>
                    {t("sellProperty.heroTitle")}
                </h1>

                <p>
                    {t("sellProperty.heroDescription")}
                </p>

            </section>

            <section className="request-form-section">

                <form
                    className="property-request-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-section">

                        <div className="form-section-heading">
                            <h2>
                                {t(
                                    "sellProperty.contact.title"
                                )}
                            </h2>

                            <p>
                                {t(
                                    "sellProperty.contact.description"
                                )}
                            </p>
                        </div>

                        <div className="form-grid">

                            <div className="form-field">

                                <label htmlFor="client_name">
                                    {t(
                                        "sellProperty.fields.fullName"
                                    )}
                                </label>

                                <input
                                    id="client_name"
                                    name="client_name"
                                    type="text"
                                    value={formData.client_name}
                                    onChange={handleChange}
                                    placeholder={t(
                                        "sellProperty.placeholders.fullName"
                                    )}
                                    required
                                />

                            </div>

                            <div className="form-field">

                                <label htmlFor="client_age">
                                    {t(
                                        "sellProperty.fields.age"
                                    )}
                                </label>

                                <input
                                    id="client_age"
                                    name="client_age"
                                    type="number"
                                    min="18"
                                    value={formData.client_age}
                                    onChange={handleChange}
                                    placeholder={t(
                                        "sellProperty.placeholders.age"
                                    )}
                                    required
                                />

                            </div>

                            <div className="form-field">

                                <label htmlFor="phone">
                                    {t(
                                        "sellProperty.fields.phone"
                                    )}
                                </label>

                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder={t(
                                        "sellProperty.placeholders.phone"
                                    )}
                                    required
                                />

                            </div>

                            <div className="form-field">

                                <label htmlFor="current_area">
                                    {t(
                                        "sellProperty.fields.currentArea"
                                    )}
                                </label>

                                <input
                                    id="current_area"
                                    name="current_area"
                                    type="text"
                                    value={formData.current_area}
                                    onChange={handleChange}
                                    placeholder={t(
                                        "sellProperty.placeholders.currentArea"
                                    )}
                                    required
                                />

                            </div>

                        </div>

                    </div>

                    <div className="form-section">

                        <div className="form-section-heading">

                            <h2>
                                {t(
                                    "sellProperty.property.title"
                                )}
                            </h2>

                            <p>
                                {t(
                                    "sellProperty.property.description"
                                )}
                            </p>

                        </div>

                        <div className="form-grid">

                            <div className="form-field">
                                  <label htmlFor="property_type">
                                    {t(
                                        "sellProperty.fields.propertyType"
                                    )}
                                </label>

                                <select
                                    id="property_type"
                                    name="property_type"
                                    value={formData.property_type}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled>
                                        {t(
                                            "sellProperty.fields.selectPropertyType"
                                        )}
                                    </option>

                                    <option value="apartment">
                                        {t(
                                            "sellProperty.propertyTypes.apartment"
                                        )}
                                    </option>

                                    <option value="villa">
                                        {t(
                                            "sellProperty.propertyTypes.villa"
                                        )}
                                    </option>

                                    <option value="land">
                                        {t(
                                            "sellProperty.propertyTypes.land"
                                        )}
                                    </option>

                                    <option value="commercial">
                                        {t(
                                            "sellProperty.propertyTypes.commercial"
                                        )}
                                    </option>

                                    <option value="other">
                                        {t(
                                            "sellProperty.propertyTypes.other"
                                        )}
                                    </option>

                                </select>

                            </div>

                            <div className="form-field">

                                <label htmlFor="area">
                                    {t(
                                        "sellProperty.fields.area"
                                    )}
                                </label>

                                <input
                                    id="area"
                                    name="area"
                                    type="number"
                                    min="0"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder={t(
                                        "sellProperty.placeholders.area"
                                    )}
                                    required
                                />

                            </div>

                            <div className="form-field">

                                <label htmlFor="asking_price">
                                    {t(
                                        "sellProperty.fields.askingPrice"
                                    )}
                                </label>

                                <input
                                    id="asking_price"
                                    name="asking_price"
                                    type="number"
                                    min="0"
                                    value={formData.asking_price}
                                    onChange={handleChange}
                                    placeholder={t(
                                        "sellProperty.placeholders.askingPrice"
                                    )}
                                    required
                                />

                            </div>

                        </div>

                        <div className="form-field">

                            <label htmlFor="description">
                                {t(
                                    "sellProperty.fields.description"
                                )}
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                rows="6"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder={t(
                                    "sellProperty.placeholders.description"
                                )}
                                required
                            />

                        </div>

                    </div>

                    {error && (
                        <div className="form-error">
                            {error}
                        </div>
                    )}

                    {submitted && (
                        <div className="form-success">
                            {t(
                                "sellProperty.success"
                            )}
                        </div>
                    )}

                    <div className="form-submit">

                        <button
                            type="submit"
                            disabled={submitting}
                        >
                            {submitting
                                ? t(
                                    "sellProperty.submitting"
                                )
                                : t(
                                    "sellProperty.submit"
                                )}
                        </button>

                        <p>
                            {t(
                                "sellProperty.submitDescription"
                            )}
                        </p>

                    </div>

                </form>

            </section>

        </main>
    );
}

export default SellProperty;