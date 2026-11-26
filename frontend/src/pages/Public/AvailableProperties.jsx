import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../../services/api";
import { useTranslation } from "../../translations/usetranslation";

import "./AvailableProperties.css";

function Properties() {

    const { t } = useTranslation();

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        async function loadProperties() {

            try {

                setLoading(true);
                setError("");

                const data = await apiRequest(
                    "/properties/"
                );

                const availableProperties = data.filter(
                    (property) =>
                        property.status === "available"
                );

                setProperties(availableProperties);

            } catch (err) {

                setError(
                    err.message ||
                    t(
                        "availableProperties.errors.load"
                    )
                );

            } finally {

                setLoading(false);

            }

        }

        loadProperties();

    }, []);


    if (loading) {

        return (

            <div className="public-properties-page">

                <div className="public-properties-loading">

                    {t(
                        "availableProperties.loading"
                    )}

                </div>

            </div>

        );

    }


    if (error) {

        return (

            <div className="public-properties-page">

                <div className="public-properties-error">

                    {error}

                </div>

            </div>

        );

    }


    return (

        <div className="public-properties-page">

            <div className="public-properties-header">

                <div>

                    <span className="public-properties-eyebrow">
                        {t(
                            "availableProperties.eyebrow"
                        )}
                    </span>

                    <h1>
                        {t(
                            "availableProperties.title"
                        )}
                    </h1>

                    <p>
                        {t(
                            "availableProperties.description"
                        )}
                    </p>

                </div>

            </div>


            {properties.length === 0 ? (

                <div className="public-properties-empty">

                    <h2>
                        {t(
                            "availableProperties.empty.title"
                        )}
                    </h2>

                    <p>
                        {t(
                            "availableProperties.empty.description"
                        )}
                    </p>

                </div>

            ) : (

                <div className="public-properties-grid">

                    {properties.map((property) => (

                        <article
                            className="public-property-card"
                            key={property.id}
                        >

                            <div className="public-property-image">

                                {property.images &&
                                property.images.length > 0 ? (

                                    <img
                                        src={
                                            property
                                                .images[0]
                                                .image
                                        }
                                        alt={`${property.property_type} in ${property.location}`}
                                    />

                                ) : (

                                    <div className="public-property-no-image">
                                          {t(
                                            "availableProperties.noImage"
                                        )}

                                    </div>

                                )}

                            </div>


                            <div className="public-property-content">

                                <div className="public-property-type">

                                    {property.property_type}

                                </div>


                                <h2>
                                    {property.location}
                                </h2>


                                <p className="public-property-governorate">

                                    {property.governorate}

                                </p>


                                <div className="public-property-meta">

                                    <span>

                                        {property.area}{" "}
                                        {t(
                                            "availableProperties.areaUnit"
                                        )}

                                    </span>


                                    <span>

                                        {Number(
                                            property.asking_price
                                        ).toLocaleString(
                                            "en-US"
                                        )}{" "}
                                        {t(
                                            "availableProperties.currency"
                                        )}

                                    </span>

                                </div>


                                <Link
                                    to={`/available-properties/${property.id}`}
                                    className="public-property-button"
                                >

                                    {t(
                                        "availableProperties.viewDetails"
                                    )}

                                </Link>

                            </div>

                        </article>

                    ))}

                </div>

            )}

        </div>

    );

}

export default Properties;