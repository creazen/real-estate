import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { apiRequest } from "../../services/api";
import "./PropertyRequest.css";

import { useTranslation } from "../../translations/usetranslation";


function PropertyRequest() {

    const { id } = useParams();

    const { t } = useTranslation();

    const [property, setProperty] = useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    const [formData, setFormData] = useState({
        client_name: "",
        client_age: "",
        phone: "",
        current_area: "",
        email: "",
    });


    const [submitting, setSubmitting] =
        useState(false);

    const [submitted, setSubmitted] =
        useState(false);

    const [submitError, setSubmitError] =
        useState("");


    const handleChange = (event) => {

        const { name, value } =
            event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

    };


    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            setSubmitting(true);
            setSubmitError("");

            await apiRequest(
                "/requests/sale/",
                {
                    method: "POST",

                    body: {
                        property_id:
                            property.id,

                        client_name:
                            formData.client_name,

                        client_age:
                            formData.client_age,

                        phone:
                            formData.phone,

                        current_area:
                            formData.current_area,

                        email:
                            formData.email,
                    },
                }
            );

            setSubmitted(true);

        } catch (err) {

            setSubmitError(
                err.message ||
                t(
                    "propertyRequest.errors.submit"
                )
            );

        } finally {

            setSubmitting(false);

        }

    };


    useEffect(() => {

        async function loadProperty() {

            try {

                setLoading(true);
                setError("");

                const data = await apiRequest(
                    `/properties/${id}/`
                );

                setProperty(data);

            } catch (err) {

                setError(
                    err.message ||
                    t(
                        "propertyRequest.errors.load"
                    )
                );

            } finally {

                setLoading(false);

            }

        }

        loadProperty();

    }, [id, t]);


    if (loading) {

        return (

            <div className="public-property-request-page">

                <div className="public-property-request-loading">

                    {t(
                        "propertyRequest.loading"
                    )}

                </div>

            </div>

        );

    }


    if (error) {

        return (

            <div className="public-property-request-page">

                <div className="public-property-request-error">

                    {error}

                </div>

            </div>

        );

    }


    if (!property) {
        return null;
    }


    if (submitted) {

        return (

            <div className="public-property-request-page">

                <div className="public-property-request-container">

                    <div className="public-property-request-success">

                        <div className="public-property-request-success-icon">
                            ✓
                        </div>


                        <span>
                            {t(
                                "propertyRequest.success.label"
                            )}
                        </span>
                        <h1>

                            {t(
                                "propertyRequest.success.title"
                            )}

                        </h1>


                        <p>

                            {t(
                                "propertyRequest.success.description"
                            )}

                        </p>


                        <div className="public-property-request-success-actions">

                            <Link
                                to={`/available-properties/${property.id}`}
                                className="public-property-request-success-primary"
                            >

                                {t(
                                    "propertyRequest.success.backToProperty"
                                )}

                            </Link>


                            <Link
                                to="/"
                                className="public-property-request-success-secondary"
                            >

                                {t(
                                    "propertyRequest.success.backToHome"
                                )}

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        );

    }


    return (

        <div className="public-property-request-page">

            <div className="public-property-request-container">


                <Link
                    to={`/available-properties/${property.id}`}
                    className="public-property-request-back"
                >

                    <span>
                        {t(
                            "propertyRequest.back"
                        )}
                    </span>

                </Link>


                <div className="public-property-request-header">

                    <span>

                        {t(
                            "propertyRequest.header.label"
                        )}

                    </span>


                    <h1>

                        {t(
                            "propertyRequest.header.title"
                        )}

                    </h1>


                    <p>

                        {t(
                            "propertyRequest.header.description"
                        )}

                    </p>

                </div>


                <div className="public-property-request-property">

                    <h2>
                        {property.location}
                    </h2>


                    <p>

                        {property.governorate}

                        {" · "}

                        {property.property_type}

                    </p>


                    <div className="public-property-request-property-meta">

                        <div>

                            <span>
                                {t(
                                    "propertyRequest.property.area"
                                )}
                            </span>

                            <strong>

                                {property.area}{" "}

                                {t(
                                    "propertyRequest.units.squareMeter"
                                )}

                            </strong>

                        </div>


                        <div>

                            <span>
                                {t(
                                    "propertyRequest.property.askingPrice"
                                )}
                            </span>

                            <strong>

                                {Number(
                                    property.asking_price
                                ).toLocaleString(
                                    "en-US"
                                )}{" "}
                                  {t(
                                    "propertyRequest.units.currency"
                                )}

                            </strong>

                        </div>

                    </div>

                </div>


                <div className="public-property-request-form-wrapper">

                    <h2>

                        {t(
                            "propertyRequest.form.title"
                        )}

                    </h2>


                    <p>

                        {t(
                            "propertyRequest.form.description"
                        )}

                    </p>


                    <form
                        className="public-property-request-form"
                        onSubmit={handleSubmit}
                    >


                        <div className="public-property-request-field">

                            <label htmlFor="client_name">

                                {t(
                                    "propertyRequest.fields.fullName"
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
                                placeholder={t(
                                    "propertyRequest.placeholders.fullName"
                                )}
                                required
                            />

                        </div>


                        <div className="public-property-request-field">

                            <label htmlFor="client_age">

                                {t(
                                    "propertyRequest.fields.age"
                                )}

                            </label>


                            <input
                                id="client_age"
                                name="client_age"
                                type="number"
                                min="18"
                                value={
                                    formData.client_age
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder={t(
                                    "propertyRequest.placeholders.age"
                                )}
                                required
                            />

                        </div>


                        <div className="public-property-request-field">

                            <label htmlFor="phone">

                                {t(
                                    "propertyRequest.fields.phone"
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
                                placeholder={t(
                                    "propertyRequest.placeholders.phone"
                                )}
                                required
                            />

                        </div>


                        <div className="public-property-request-field">

                            <label htmlFor="current_area">
                                  {t(
                                    "propertyRequest.fields.currentArea"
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
                                placeholder={t(
                                    "propertyRequest.placeholders.currentArea"
                                )}
                                required
                            />

                        </div>


                        <div className="public-property-request-field">

                            <label htmlFor="email">

                                {t(
                                    "propertyRequest.fields.email"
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
                                placeholder={t(
                                    "propertyRequest.placeholders.email"
                                )}
                            />

                        </div>


                        {submitError && (

                            <div className="public-property-request-submit-error">

                                {submitError}

                            </div>

                        )}


                        <button
                            type="submit"
                            className="public-property-request-submit"
                            disabled={submitting}
                        >

                            {submitting
                                ? t(
                                    "propertyRequest.submitting"
                                )
                                : t(
                                    "propertyRequest.submit"
                                )
                            }

                        </button>


                    </form>

                </div>

            </div>

        </div>

    );

}


export default PropertyRequest;