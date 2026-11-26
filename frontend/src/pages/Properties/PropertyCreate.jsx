import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    apiMultipartRequest,
    apiRequest,
} from "../../services/api";

import { useTranslation } from "../../translations/usetranslation";

import "./PropertyCreate.css";


function PropertyCreate() {

    const navigate = useNavigate();

    const { t } = useTranslation();

    const fileInputRef = useRef(null);


    // =========================
    // State
    // =========================

    const [governorates, setGovernorates] = useState([]);

    const [loadingGovernorates, setLoadingGovernorates] =
        useState(true);

    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");

    const [selectedImages, setSelectedImages] =
        useState([]);


    const [formData, setFormData] = useState({
        property_type: "",
        governorate: "",
        location: "",
        area: "",
        asking_price: "",
        status: "available",
        description: "",
    });


    // =========================
    // Load Governorates
    // =========================

    useEffect(() => {

        async function loadGovernorates() {

            try {

                setLoadingGovernorates(true);
                setError("");

                const data = await apiRequest(
                    "/properties/governorates/"
                );

                setGovernorates(data);

            } catch (err) {

                console.error(
                    "Failed to load governorates:",
                    err
                );

                setError(
                    err.message ||
                    t(
                        "properties.create.errors.loadGovernorates"
                    )
                );

            } finally {

                setLoadingGovernorates(false);

            }
        }

        loadGovernorates();

    }, []);


    // =========================
    // Form Change
    // =========================

    function handleChange(event) {

        const {
            name,
            value,
        } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

    }


    // =========================
    // Image Selection
    // =========================

    function handleImageChange(event) {

        const files = Array.from(
            event.target.files || []
        );

        setError("");


        if (files.length > 10) {

            setError(
                t(
                    "properties.create.errors.maximumImages"
                )
            );

            setSelectedImages([]);

            event.target.value = "";

            return;
        }


        setSelectedImages(files);

    }


    // =========================
    // Submit
    // =========================

    async function handleSubmit(event) {

        event.preventDefault();

        setError("");


        if (!formData.property_type) {

            setError(
                t(
                    "properties.create.errors.propertyTypeRequired"
                )
            );

            return;
        }


        if (!formData.governorate) {

            setError(
                t(
                    "properties.create.errors.governorateRequired"
                )
            );

            return;
        }


        if (!formData.location.trim()) {

            setError(
                t(
                    "properties.create.errors.locationRequired"
                )
            );

            return;
        }


        if (!formData.area) {

            setError(
                t(
                    "properties.create.errors.areaRequired"
                )
            );

            return;
        }


        if (!formData.asking_price) {

            setError(
                t(
                    "properties.create.errors.askingPriceRequired"
                )
            );

            return;
        }if (!formData.description.trim()) {

            setError(
                t(
                    "properties.create.errors.descriptionRequired"
                )
            );

            return;
        }


        try {

            setSubmitting(true);


            // =========================
            // Create Property
            // =========================

            const property = await apiRequest(
                "/properties/",
                {
                    method: "POST",

                    body: {
                        property_type:
                            formData.property_type,

                        governorate:
                            Number(
                                formData.governorate
                            ),

                        location:
                            formData.location.trim(),

                        area:
                            formData.area,

                        asking_price:
                            formData.asking_price,

                        description:
                            formData.description.trim(),

                        status:
                            formData.status,
                    },
                }
            );


            // =========================
            // Upload Images
            // =========================

            for (
                const image of selectedImages
            ) {

                const imageFormData =
                    new FormData();

                imageFormData.append(
                    "image",
                    image
                );

                await apiMultipartRequest(
                    `/properties/${property.id}/images/`,
                    {
                        method: "POST",
                        body: imageFormData,
                    }
                );

            }


            // =========================
            // Success
            // =========================

            navigate(
                `/properties/${property.id}`
            );

        } catch (err) {

            console.error(
                "Failed to create property:",
                err
            );

            setError(
                err.message ||
                t(
                    "properties.create.errors.createProperty"
                )
            );

        } finally {

            setSubmitting(false);

        }

    }


    // =========================
    // Open File Picker
    // =========================

    function openFilePicker() {

        fileInputRef.current?.click();

    }


    return (
        <div className="property-create-page">

            <div className="property-create-header">

                <div>

                    <span className="property-create-eyebrow">
                        {t(
                            "properties.create.properties"
                        )}
                    </span>

                    <h1>
                        {t(
                            "properties.create.title"
                        )}
                    </h1>

                    <p>
                        {t(
                            "properties.create.description"
                        )}
                    </p>

                </div>


                <Link
                    to="/properties"
                    className="property-create-back"
                >
                    ←{" "}
                    {t(
                        "properties.create.backToProperties"
                    )}
                </Link>

            </div>


            {error && (
                <div className="property-create-error">
                    {error}
                </div>
            )}


            <form
                className="property-create-form"
                onSubmit={handleSubmit}
            >

                {/* =========================
                    Property Information
                ========================= */}<section className="property-form-section">

                    <div className="property-section-header">

                        <div>

                            <h2>
                                {t(
                                    "properties.create.propertyInformation"
                                )}
                            </h2>

                            <p>
                                {t(
                                    "properties.create.propertyInformationDescription"
                                )}
                            </p>

                        </div>

                    </div>


                    <div className="property-form-grid">

                        {/* Property Type */}

                        <div className="property-field">

                            <label htmlFor="property_type">
                                {t(
                                    "properties.create.propertyType"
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
                            >

                                <option value="">
                                    {t(
                                        "properties.create.selectPropertyType"
                                    )}
                                </option>

                                <option value="apartment">
                                    {t(
                                        "properties.create.apartment"
                                    )}
                                </option>

                                <option value="villa">
                                    {t(
                                        "properties.create.villa"
                                    )}
                                </option>

                                <option value="land">
                                    {t(
                                        "properties.create.land"
                                    )}
                                </option>

                                <option value="commercial">
                                    {t(
                                        "properties.create.commercial"
                                    )}
                                </option>

                                <option value="other">
                                    {t(
                                        "properties.create.other"
                                    )}
                                </option>

                            </select>

                        </div>


                        {/* Governorate */}

                        <div className="property-field">

                            <label htmlFor="governorate">
                                {t(
                                    "properties.create.governorate"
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
                                disabled={
                                    loadingGovernorates
                                }
                            ><option value="">
                                    {loadingGovernorates
                                        ? t(
                                              "properties.create.loadingGovernorates"
                                          )
                                        : t(
                                              "properties.create.selectGovernorate"
                                          )}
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


                        {/* Location */}

                        <div className="property-field property-field-wide">

                            <label htmlFor="location">
                                {t(
                                    "properties.create.location"
                                )}
                            </label>

                            <input
                                id="location"
                                name="location"
                                type="text"
                                value={
                                    formData.location
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder={t(
                                    "properties.create.locationPlaceholder"
                                )}
                            />

                        </div>


                        {/* Area */}

                        <div className="property-field">

                            <label htmlFor="area">
                                {t(
                                    "properties.create.area"
                                )}
                            </label>

                            <div className="property-input-with-unit">

                                <input
                                    id="area"
                                    name="area"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={
                                        formData.area
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder={t(
                                        "properties.create.areaPlaceholder"
                                    )}
                                />

                                <span>
                                    {t(
                                        "properties.create.squareMeter"
                                    )}
                                </span>

                            </div>

                        </div>


                        {/* Asking Price */}

                        <div className="property-field"><label htmlFor="asking_price">
                                {t(
                                    "properties.create.askingPrice"
                                )}
                            </label>

                            <div className="property-input-with-unit">

                                <input
                                    id="asking_price"
                                    name="asking_price"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={
                                        formData.asking_price
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder={t(
                                        "properties.create.askingPricePlaceholder"
                                    )}
                                />

                                <span>
                                    {t(
                                        "properties.create.egp"
                                    )}
                                </span>

                            </div>

                        </div>


                        {/* Status */}

                        <div className="property-field">

                            <label htmlFor="status">
                                {t(
                                    "properties.create.status"
                                )}
                            </label>

                            <select
                                id="status"
                                name="status"
                                value={
                                    formData.status
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="available">
                                    {t(
                                        "properties.create.available"
                                    )}
                                </option>

                                <option value="sold">
                                    {t(
                                        "properties.create.sold"
                                    )}
                                </option>

                                <option value="hidden">
                                    {t(
                                        "properties.create.hidden"
                                    )}
                                </option>

                            </select>

                        </div>

                    </div>

                </section>


                {/* =========================
                    Description
                ========================= */}

                <section className="property-form-section">

                    <div className="property-section-header">

                        <div>

                            <h2>
                                {t(
                                    "properties.create.descriptionSection"
                                )}
                            </h2>

                            <p>
                                {t(
                                    "properties.create.descriptionSectionDescription"
                                )}
                            </p>

                        </div>

                    </div>


                    <div className="property-field">

                        <label htmlFor="description">
                            {t(
                                "properties.create.propertyDescription"
                            )}
                        </label><textarea
                            id="description"
                            name="description"
                            rows="7"
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                            placeholder={t(
                                "properties.create.propertyDescriptionPlaceholder"
                            )}
                        />

                    </div>

                </section>


                {/* =========================
                    Images
                ========================= */}

                <section className="property-form-section">

                    <div className="property-section-header">

                        <div>

                            <h2>
                                {t(
                                    "properties.create.propertyImages"
                                )}
                            </h2>

                            <p>
                                {t(
                                    "properties.create.propertyImagesDescription"
                                )}
                            </p>

                        </div>

                    </div>


                    <div className="property-image-upload">

                        <div className="property-upload-icon">
                            +
                        </div>

                        <h3>
                            {t(
                                "properties.create.addPropertyImages"
                            )}
                        </h3>

                        <p>
                            {t(
                                "properties.create.imageUploadDescription"
                            )}
                        </p>


                        <button
                            type="button"
                            className="property-upload-button"
                            onClick={
                                openFilePicker
                            }
                        >
                            {t(
                                "properties.create.chooseImages"
                            )}
                        </button>


                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            multiple
                            hidden
                            onChange={
                                handleImageChange
                            }
                        />


                        {selectedImages.length > 0 && (

                            <div className="property-selected-images">

                                {selectedImages.map(
                                    (image, index) => (

                                        <div
                                            key={`${image.name}-${index}`}
                                            className="property-selected-image"
                                        >
                                            {image.name}
                                        </div>

                                    )
                                )}

                            </div>

                        )}

                    </div>

                </section>


                {/* =========================
                    Actions
                ========================= */}

                <div className="property-create-actions">

                    <Link
                        to="/properties"
                        className="property-cancel-button"
                    >
                        {t(
                            "properties.create.cancel"
                        )}
                    </Link><button
                        type="submit"
                        className="property-submit-button"
                        disabled={submitting}
                    >

                        {submitting
                            ? t(
                                  "properties.create.creatingProperty"
                              )
                            : t(
                                  "properties.create.createProperty"
                              )}

                    </button>

                </div>

            </form>

        </div>
    );
}


export default PropertyCreate;