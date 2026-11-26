import { useEffect, useState } from "react";
import "./Governrates.css";

import {
    getGovernorates,
    createGovernorate,
    deleteGovernorate,
} from "../../services/governrates";

import { useTranslation } from "../../translations/usetranslation";


function Governorates() {

    const { t } = useTranslation();

    const [governorates, setGovernorates] = useState([]);

    const [name, setName] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    useEffect(() => {

        async function loadGovernorates() {

            setLoading(true);
            setError("");

            try {

                const data = await getGovernorates();

                setGovernorates(data);

            } catch (error) {

                console.error(
                    "Failed to load governorates:",
                    error
                );

                setError(
                    error.message ||
                    t("governorates.errors.load")
                );

            } finally {

                setLoading(false);

            }
        }

        loadGovernorates();

    }, []);


    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setSuccess("");

        const governorateName = name.trim();

        if (!governorateName) {

            setError(
                t("governorates.errors.required")
            );

            return;
        }

        setSubmitting(true);

        try {

            const governorate =
                await createGovernorate(
                    governorateName
                );

            setGovernorates(
                (previous) =>
                    [
                        ...previous,
                        governorate,
                    ].sort((a, b) =>
                        a.name.localeCompare(
                            b.name
                        )
                    )
            );

            setName("");

            setSuccess(
                t("governorates.success")
            );

        } catch (error) {

            console.error(
                "Failed to create governorate:",
                error
            );

            setError(
                error.message ||
                t("governorates.errors.add")
            );

        } finally {

            setSubmitting(false);

        }
    }


    async function handleDelete(id) {

        const governorate =
            governorates.find(
                (item) => item.id === id
            );

        if (!governorate) {
            return;
        }

        const confirmed = window.confirm(
            t("governorates.confirmDelete")
        );

        if (!confirmed) {
            return;
        }

        setError("");
        setSuccess("");
        setDeletingId(id);

        try {

            await deleteGovernorate(id);

            setGovernorates(
                (previous) =>
                    previous.filter(
                        (item) =>
                            item.id !== id
                    )
            );

            setSuccess(
                t("governorates.deleteSuccess")
            );

        } catch (error) {

            console.error(
                "Failed to delete governorate:",
                error
            );

            setError(
                error.message ||
                t("governorates.errors.delete")
            );

        } finally {

            setDeletingId(null);

        }
    }


    return (
        <div className="governorates-page">

            <div className="governorates-header">

                <div>

                    <span>
                        {t("governorates.locations")}
                    </span>

                    <h1>
                        {t("governorates.title")}
                    </h1>
                    <p>
                        {t("governorates.description")}
                    </p>

                </div>

            </div>


            <div className="governorates-content">

                <section className="governorates-add-card">

                    <div>

                        <span>
                            {t(
                                "governorates.addGovernorate"
                            )}
                        </span>

                        <h2>
                            {t(
                                "governorates.addNewGovernorate"
                            )}
                        </h2>

                    </div>


                    <form
                        onSubmit={handleSubmit}
                        className="governorates-add-form"
                    >

                        <div className="governorates-field">

                            <label htmlFor="governorate-name">
                                {t(
                                    "governorates.governorateName"
                                )}
                            </label>

                            <input
                                id="governorate-name"
                                type="text"
                                value={name}
                                onChange={(event) =>
                                    setName(
                                        event.target.value
                                    )
                                }
                                placeholder={t(
                                    "governorates.namePlaceholder"
                                )}
                                disabled={submitting}
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            disabled={submitting}
                        >
                            {submitting
                                ? t(
                                      "governorates.adding"
                                  )
                                : t(
                                      "governorates.add"
                                  )}
                        </button>

                    </form>

                </section>


                <section className="governorates-list-card">

                    <div className="governorates-list-header">

                        <div>

                            <span>
                                {t(
                                    "governorates.availableLocations"
                                )}
                            </span>

                            <h2>
                                {t(
                                    "governorates.title"
                                )}
                            </h2>

                        </div>


                        <strong>
                            {governorates.length}
                        </strong>

                    </div>


                    {error && (
                        <div className="governorates-error">
                            {error}
                        </div>
                    )}


                    {success && (
                        <div className="governorates-success">
                            {success}
                        </div>
                    )}


                    {loading ? (

                        <div className="governorates-state">

                            {t(
                                "governorates.loading"
                            )}

                        </div>

                    ) : governorates.length === 0 ? (

                        <div className="governorates-state">

                            {t(
                                "governorates.empty"
                            )}

                        </div>

                    ) : (
                        <div className="governorates-list">

                            {governorates.map(
                                (governorate) => (

                                    <div
                                        key={
                                            governorate.id
                                        }
                                        className="governorate-item"
                                    >

                                        <span>
                                            {
                                                governorate.name
                                            }
                                        </span>


                                        <button
                                            type="button"
                                            className="governorate-delete-button"
                                            onClick={() =>
                                                handleDelete(
                                                    governorate.id
                                                )
                                            }
                                            disabled={
                                                deletingId ===
                                                governorate.id
                                            }
                                        >

                                            {deletingId ===
                                            governorate.id
                                                ? t(
                                                      "governorates.deleting"
                                                  )
                                                : t(
                                                      "governorates.delete"
                                                  )}

                                        </button>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </section>

            </div>

        </div>
    );
}


export default Governorates;