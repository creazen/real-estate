import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import "./PropertyDetails.css";

import { apiRequest } from "../../services/api";
import PropertyImageSlider from "../../components/property/PropertyImageSlider";

import { useTranslation } from "../../translations/usetranslation";


function PropertyDetails() {

    const { id } = useParams();

    const { t } = useTranslation();

    const [property, setProperty] = useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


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
                        "propertyDetails.errors.load"
                    )
                );

            } finally {

                setLoading(false);

            }

        }

        loadProperty();

    }, [id]);


    if (loading) {

        return (

            <div className="public-property-details-page">

                <div className="public-property-details-loading">

                    {t(
                        "propertyDetails.loading"
                    )}

                </div>

            </div>

        );

    }


    if (error) {

        return (

            <div className="public-property-details-page">

                <div className="public-property-details-error">

                    {error}

                </div>

            </div>

        );

    }


    if (!property) {
        return null;
    }


    return (

        <div className="public-property-details-page">

            <div className="public-property-details-header">

                <Link
                    to="/available-properties"
                    className="public-property-back"
                >

                    <span>
                        {t(
                            "propertyDetails.back"
                        )}
                    </span>

                </Link>


                <h1>
                    {property.location}
                </h1>


                <p>
                    {property.governorate}
                </p>

            </div>


            <div className="public-property-details-content">

                <div className="public-property-details-images">

                    <PropertyImageSlider
                        images={
                            property.images || []
                        }
                        alt={`${property.property_type} in ${property.location}`}
                    />

                </div>


                <div className="public-property-details-info">

                    <div className="public-property-details-type">

                        {property.property_type}

                    </div>


                    <h2>

                        {t(
                            "propertyDetails.title"
                        )}

                    </h2>


                    <div className="public-property-details-meta">

                        <div>

                            <span>
                                {t(
                                    "propertyDetails.meta.location"
                                )}
                            </span>

                            <strong>
                                {property.location}
                            </strong>

                        </div>


                        <div>

                            <span>
                                {t(
                                    "propertyDetails.meta.governorate"
                                )}
                            </span>
                              <strong>
                                {property.governorate}
                            </strong>

                        </div>


                        <div>

                            <span>
                                {t(
                                    "propertyDetails.meta.area"
                                )}
                            </span>

                            <strong>
                                {property.area}{" "}
                                {t(
                                    "propertyDetails.units.squareMeter"
                                )}
                            </strong>

                        </div>


                        <div>

                            <span>
                                {t(
                                    "propertyDetails.meta.askingPrice"
                                )}
                            </span>

                            <strong>

                                {Number(
                                    property.asking_price
                                ).toLocaleString(
                                    "en-US"
                                )}{" "}

                                {t(
                                    "propertyDetails.units.currency"
                                )}

                            </strong>

                        </div>

                    </div>


                    <div className="public-property-details-description">

                        <h3>

                            {t(
                                "propertyDetails.description.title"
                            )}

                        </h3>

                        <p>
                            {property.description}
                        </p>

                    </div>


                    <Link
                        to={`/property-request/${property.id}`}
                        className="public-property-request-button"
                    >

                        {t(
                            "propertyDetails.requestButton"
                        )}

                    </Link>

                </div>

            </div>

        </div>

    );

}


export default PropertyDetails;