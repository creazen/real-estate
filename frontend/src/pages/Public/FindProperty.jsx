import { useEffect, useState } from "react";
import "./FindProperty.css";

import { apiRequest } from "../../services/api";
import { createSearchRequest } from "../../services/requests";

import { useTranslation } from "../../translations/usetranslation";


function FindProperty() {

    const { t } = useTranslation();

    const [governorates, setGovernorates] = useState([]);

    const [formData, setFormData] = useState({
        client_name: "",
        email: "",
        client_age: "",
        phone: "",
        current_area: "",
        governorate: "",
        property_type: "",
        desired_area: "",
        budget: "",
        required_specs: "",
        notes: "",
    });

    const [loadingGovernorates, setLoadingGovernorates] =
        useState(true);

    const [submitting, setSubmitting] =
        useState(false);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState(false);


    useEffect(() => {

        async function loadGovernorates() {

            try {

                const data = await apiRequest(
                    "/properties/governorates/"
                );

                setGovernorates(data);

            } catch (error) {

                console.error(
                    "Failed to load governorates:",
                    error
                );

                setError(
                    t(
                        "findProperty.errors.governorates"
                    )
                );

            } finally {

                setLoadingGovernorates(false);

            }

        }

        loadGovernorates();

    }, [t]);


    function handleChange(event) {

        const { name, value } =
            event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

    }


    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setSuccess(false);
        setSubmitting(true);

        try {

            await createSearchRequest({
                ...formData,

                client_age:
                    Number(formData.client_age),

                governorate:
                    Number(formData.governorate),

                budget:
                    formData.budget,
            });

            setSuccess(true);

            setFormData({
                client_name: "",
                email: "",
                client_age: "",
                phone: "",
                current_area: "",
                governorate: "",
                property_type: "",
                desired_area: "",
                budget: "",
                required_specs: "",
                notes: "",
            });

        } catch (error) {

            console.error(
                "Failed to submit search request:",
                error
            );

            setError(
                error.message ||
                t(
                    "findProperty.errors.submit"
                )
            );

        } finally {

            setSubmitting(false);

        }

    }


    return (

        <main className="find-property-page">

            {/* Hero */}

            <section className="find-property-hero">

                <span className="find-property-eyebrow">

                    {t(
                        "findProperty.heroLabel"
                    )}

                </span>

                <h1>

                    {t(
                        "findProperty.heroTitle"
                    )}

                </h1>

                <p>

                    {t(
                        "findProperty.heroDescription"
                    )}

                </p>

            </section>


            {/* Form */}

            <section className="find-property-form-section">

                <form
                    className="find-property-form"
                    onSubmit={handleSubmit}
                >

                    <div className="find-property-form-heading">

                        <span>
                            {t(
                                "findProperty.formLabel"
                            )}

                        </span>

                        <h2>

                            {t(
                                "findProperty.formTitle"
                            )}

                        </h2>

                    </div>


                    {/* Contact Information */}

                    <div className="find-property-form-group">

                        <h3>

                            {t(
                                "findProperty.contact.title"
                            )}

                        </h3>


                        <div className="find-property-form-grid">

                            <div className="find-property-field">

                                <label htmlFor="client_name">

                                    {t(
                                        "findProperty.fields.fullName"
                                    )}

                                </label>

                                <input
                                    id="client_name"
                                    name="client_name"
                                    type="text"
                                    value={
                                        formData.client_name
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            <div className="find-property-field">

                                <label htmlFor="email">

                                    {t(
                                        "findProperty.fields.email"
                                    )}

                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={
                                        formData.email
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            <div className="find-property-field">

                                <label htmlFor="client_age">

                                    {t(
                                        "findProperty.fields.age"
                                    )}

                                </label>

                                <input
                                    id="client_age"
                                    name="client_age"
                                    type="number"
                                    min="1"
                                    value={
                                        formData.client_age
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            <div className="find-property-field">

                                <label htmlFor="phone">

                                    {t(
                                        "findProperty.fields.phone"
                                    )}

                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={
                                        formData.phone
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            <div className="find-property-field">

                                <label htmlFor="current_area">

                                    {t(
                                        "findProperty.fields.currentArea"
                                    )}

                                </label>

                                <input
                                    id="current_area"
                                    name="current_area"
                                    type="text"
                                    value={
                                        formData.current_area
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>


                            <div className="find-property-field">

                                <label htmlFor="governorate">

                                    {t(
                                        "findProperty.fields.governorate"
                                    )}

                                </label>


                                <select
                                    id="governorate"
                                    name="governorate"
                                    value={
                                        formData.governorate
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                    disabled={
                                        loadingGovernorates
                                    }
                                >

                                    <option value="">

                                        {loadingGovernorates
                                            ? t(
                                                "findProperty.fields.loadingGovernorates"
                                            )
                                            : t(
                                                "findProperty.fields.selectGovernorate"
                                            )
                                        }

                                    </option>


                                    {governorates.map(
                                        (governorate) => (

                                            <option
                                                key={
                                                    governorate.id
                                                }
                                                value={
                                                    governorate.id
                                                }
                                            >

                                                {
                                                    governorate.name
                                                }

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>

                        </div>

                    </div>
                        {/* Property Requirements */}

                    <div className="find-property-form-group">

                        <h3>

                            {t(
                                "findProperty.property.title"
                            )}

                        </h3>


                        <div className="find-property-form-grid">

                            <div className="find-property-field">

                                <label htmlFor="property_type">

                                    {t(
                                        "findProperty.fields.propertyType"
                                    )}

                                </label>


                                <select
                                    id="property_type"
                                    name="property_type"
                                    value={
                                        formData.property_type
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                >

                                    <option value="">

                                        {t(
                                            "findProperty.fields.selectPropertyType"
                                        )}

                                    </option>

                                    <option value="apartment">

                                        {t(
                                            "findProperty.propertyTypes.apartment"
                                        )}

                                    </option>

                                    <option value="villa">

                                        {t(
                                            "findProperty.propertyTypes.villa"
                                        )}

                                    </option>

                                    <option value="land">

                                        {t(
                                            "findProperty.propertyTypes.land"
                                        )}

                                    </option>

                                    <option value="commercial">

                                        {t(
                                            "findProperty.propertyTypes.commercial"
                                        )}

                                    </option>

                                    <option value="other">

                                        {t(
                                            "findProperty.propertyTypes.other"
                                        )}

                                    </option>

                                </select>

                            </div>


                            <div className="find-property-field">

                                <label htmlFor="desired_area">

                                    {t(
                                        "findProperty.fields.desiredArea"
                                    )}

                                </label>

                                <input
                                    id="desired_area"
                                    name="desired_area"
                                    type="text"
                                    placeholder={t(
                                        "findProperty.placeholders.desiredArea"
                                    )}
                                    value={
                                        formData.desired_area
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>
                            <div className="find-property-field">

                                <label htmlFor="budget">

                                    {t(
                                        "findProperty.fields.budget"
                                    )}

                                </label>

                                <input
                                    id="budget"
                                    name="budget"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={
                                        formData.budget
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />

                            </div>

                        </div>

                    </div>


                    {/* Additional Requirements */}

                    <div className="find-property-form-group">

                        <h3>

                            {t(
                                "findProperty.additional.title"
                            )}

                        </h3>


                        <div className="find-property-field">

                            <label htmlFor="required_specs">

                                {t(
                                    "findProperty.fields.requiredSpecifications"
                                )}

                            </label>

                            <textarea
                                id="required_specs"
                                name="required_specs"
                                rows="5"
                                placeholder={t(
                                    "findProperty.placeholders.requiredSpecifications"
                                )}
                                value={
                                    formData.required_specs
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        <div className="find-property-field">

                            <label htmlFor="notes">

                                {t(
                                    "findProperty.fields.additionalNotes"
                                )}

                            </label>

                            <textarea
                                id="notes"
                                name="notes"
                                rows="5"
                                placeholder={t(
                                    "findProperty.placeholders.additionalNotes"
                                )}
                                value={
                                    formData.notes
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>

                    </div>


                    {/* Messages */}

                    {error && (

                        <div className="find-property-error">

                            {error}

                        </div>

                    )}


                    {success && (

                        <div className="find-property-success">

                            {t(
                                "findProperty.success"
                            )}

                        </div>

                    )}


                    {/* Submit */}

                    <button
                        type="submit"
                        className="find-property-submit"
                        disabled={submitting}
                    >
                        {submitting
                            ? t(
                                "findProperty.submitting"
                            )
                            : t(
                                "findProperty.submit"
                            )
                        }

                    </button>


                </form>

            </section>

        </main>

    );

}


export default FindProperty;