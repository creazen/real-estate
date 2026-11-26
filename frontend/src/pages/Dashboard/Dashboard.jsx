import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "./Dashboard.css";

import {
    getWebsiteServices,
    updateWebsiteServices,
} from "../../services/websiteServices";

import { useTranslation } from "../../translations/usetranslation";


function Dashboard() {

    const { t } = useTranslation();


    const [buyingEnabled, setBuyingEnabled] = useState(false);
    const [sellingEnabled, setSellingEnabled] = useState(false);

    const [servicesLoading, setServicesLoading] = useState(true);
    const [servicesError, setServicesError] = useState("");


    // ==========================================
    // Load Website Services
    // ==========================================

    useEffect(() => {

    let cancelled = false;


    async function loadWebsiteServices() {

        try {

            setServicesLoading(true);
            setServicesError("");


            const data =
                await getWebsiteServices();


            if (cancelled) {
                return;
            }


            setBuyingEnabled(
                data.buying_enabled
            );

            setSellingEnabled(
                data.selling_enabled
            );


        } catch (error) {

            if (cancelled) {
                return;
            }


            console.error(
                "Failed to load website services:",
                error
            );


            setServicesError(
                t("dashboard.websiteServices.errors.load")
            );


        } finally {

            if (!cancelled) {
                setServicesLoading(false);
            }

        }
    }


    loadWebsiteServices();


    return () => {
        cancelled = true;
    };

}, []);


    // ==========================================
    // Toggle Buying
    // ==========================================

    async function handleBuyingToggle() {

        const newValue = !buyingEnabled;


        try {

            setServicesError("");


            await updateWebsiteServices(
                newValue,
                sellingEnabled
            );


            setBuyingEnabled(newValue);


        } catch (error) {

            console.error(
                "Failed to update buying service:",
                error
            );


            setServicesError(
                t("dashboard.websiteServices.errors.buying")
            );

        }
    }


    // ==========================================
    // Toggle Selling
    // ==========================================

    async function handleSellingToggle() {

        const newValue = !sellingEnabled;


        try {

            setServicesError("");


            await updateWebsiteServices(
                buyingEnabled,
                newValue
            );


            setSellingEnabled(newValue);


        } catch (error) {

            console.error(
                "Failed to update selling service:",
                error
            );


            setServicesError(
                t("dashboard.websiteServices.errors.selling")
            );

        }
    }


    return (

        <div className="dashboard-page">

            {/* =====================================
                Header
            ====================================== */}

            <header className="dashboard-header">

                <div className="dashboard-header-content">

                    <span className="dashboard-eyebrow">
                        {t("dashboard.header.eyebrow")}
                    </span>

                    <h1>
                        {t("dashboard.header.title")}
                    </h1>

                    <p>
                        {t("dashboard.header.description")}
                    </p>

                </div>

            </header>
            {/* =====================================
                Overview
            ====================================== */}

            <section className="dashboard-section">

                <div className="dashboard-section-heading">

                    <div>

                        <span className="dashboard-section-eyebrow">
                            {t("dashboard.overview.eyebrow")}
                        </span>

                        <h2>
                            {t("dashboard.overview.title")}
                        </h2>

                    </div>

                </div>


                <div className="dashboard-stats">

                    <div className="dashboard-stat-card">

                        <span className="dashboard-stat-label">
                            {t(
                                "dashboard.overview.stats.properties.label"
                            )}
                        </span>

                        <strong className="dashboard-stat-value">
                            0
                        </strong>

                        <span className="dashboard-stat-note">
                            {t(
                                "dashboard.overview.stats.properties.note"
                            )}
                        </span>

                    </div>


                    <div className="dashboard-stat-card">

                        <span className="dashboard-stat-label">
                            {t(
                                "dashboard.overview.stats.saleRequests.label"
                            )}
                        </span>

                        <strong className="dashboard-stat-value">
                            0
                        </strong>

                        <span className="dashboard-stat-note">
                            {t(
                                "dashboard.overview.stats.saleRequests.note"
                            )}
                        </span>

                    </div>


                    <div className="dashboard-stat-card">

                        <span className="dashboard-stat-label">
                            {t(
                                "dashboard.overview.stats.searchRequests.label"
                            )}
                        </span>

                        <strong className="dashboard-stat-value">
                            0
                        </strong>

                        <span className="dashboard-stat-note">
                            {t(
                                "dashboard.overview.stats.searchRequests.note"
                            )}
                        </span>

                    </div>


                    <div className="dashboard-stat-card">

                        <span className="dashboard-stat-label">
                            {t(
                                "dashboard.overview.stats.activeUsers.label"
                            )}
                        </span>

                        <strong className="dashboard-stat-value">
                            0
                        </strong>

                        <span className="dashboard-stat-note">
                            {t(
                                "dashboard.overview.stats.activeUsers.note"
                            )}
                        </span>

                    </div>

                </div>

            </section>


            {/* =====================================
                Quick Access
            ====================================== */}

            <section className="dashboard-section">

                <div className="dashboard-section-heading">

                    <div>

                        <span className="dashboard-section-eyebrow">
                            {t("dashboard.quickAccess.eyebrow")}
                        </span>

                        <h2>
                            {t("dashboard.quickAccess.title")}
                        </h2>
                        <p>
                            {t("dashboard.quickAccess.description")}
                        </p>

                    </div>

                </div>


                <div className="dashboard-actions">

                    <Link
                        to="/properties/create"
                        className="dashboard-action-card"
                    >

                        <span className="dashboard-action-number">
                            01
                        </span>

                        <div className="dashboard-action-content">

                            <strong>
                                {t(
                                    "dashboard.quickAccess.actions.addProperty.title"
                                )}
                            </strong>

                            <span>
                                {t(
                                    "dashboard.quickAccess.actions.addProperty.description"
                                )}
                            </span>

                        </div>

                        <span className="dashboard-action-arrow">
                            →
                        </span>

                    </Link>


                    <Link
                        to="/properties"
                        className="dashboard-action-card"
                    >

                        <span className="dashboard-action-number">
                            02
                        </span>

                        <div className="dashboard-action-content">

                            <strong>
                                {t(
                                    "dashboard.quickAccess.actions.properties.title"
                                )}
                            </strong>

                            <span>
                                {t(
                                    "dashboard.quickAccess.actions.properties.description"
                                )}
                            </span>

                        </div>

                        <span className="dashboard-action-arrow">
                            →
                        </span>

                    </Link>


                    <Link
                        to="/requests/search"
                        className="dashboard-action-card"
                    >

                        <span className="dashboard-action-number">
                            03
                        </span>

                        <div className="dashboard-action-content">

                            <strong>
                                {t(
                                    "dashboard.quickAccess.actions.searchRequests.title"
                                )}
                            </strong>

                            <span>
                                {t(
                                    "dashboard.quickAccess.actions.searchRequests.description"
                                )}
                            </span>

                        </div>

                        <span className="dashboard-action-arrow">
                            →
                        </span>

                    </Link>


                    <Link
                        to="/requests/sale"
                        className="dashboard-action-card"
                    >

                        <span className="dashboard-action-number">
                            04
                        </span>

                        <div className="dashboard-action-content">

                            <strong>
                                {t(
                                    "dashboard.quickAccess.actions.saleRequests.title"
                                )}
                            </strong>

                            <span>
                                {t(
                                    "dashboard.quickAccess.actions.saleRequests.description"
                                )}
                            </span>
                        </div>

                        <span className="dashboard-action-arrow">
                            →
                        </span>

                    </Link>

                </div>

            </section>


            {/* =====================================
                Management
            ====================================== */}

            <section className="dashboard-section">

                <div className="dashboard-section-heading">

                    <div>

                        <span className="dashboard-section-eyebrow">
                            {t("dashboard.management.eyebrow")}
                        </span>

                        <h2>
                            {t("dashboard.management.title")}
                        </h2>

                        <p>
                            {t("dashboard.management.description")}
                        </p>

                    </div>

                </div>


                <div className="dashboard-management-grid">

                    <Link
                        to="/properties"
                        className="dashboard-management-card"
                    >

                        <div className="dashboard-management-top">

                            <span className="dashboard-management-label">
                                {t(
                                    "dashboard.management.properties.label"
                                )}
                            </span>

                            <span className="dashboard-management-arrow">
                                →
                            </span>

                        </div>

                        <strong>
                            {t(
                                "dashboard.management.properties.title"
                            )}
                        </strong>

                        <p>
                            {t(
                                "dashboard.management.properties.description"
                            )}
                        </p>

                    </Link>


                    <Link
                        to="/governorates"
                        className="dashboard-management-card"
                    >

                        <div className="dashboard-management-top">

                            <span className="dashboard-management-label">
                                {t(
                                    "dashboard.management.governorates.label"
                                )}
                            </span>

                            <span className="dashboard-management-arrow">
                                →
                            </span>

                        </div>

                        <strong>
                            {t(
                                "dashboard.management.governorates.title"
                            )}
                        </strong>

                        <p>
                            {t(
                                "dashboard.management.governorates.description"
                            )}
                        </p>

                    </Link>


                    <Link
                        to="/accounts/users"
                        className="dashboard-management-card"
                    >

                        <div className="dashboard-management-top">

                            <span className="dashboard-management-label">
                                {t(
                                    "dashboard.management.users.label"
                                )}
                            </span>

                            <span className="dashboard-management-arrow">
                                →
                            </span>

                        </div>

                        <strong>
                            {t(
                                "dashboard.management.users.title"
                            )}
                        </strong>
                        <p>
                            {t(
                                "dashboard.management.users.description"
                            )}
                        </p>

                    </Link>


                    <Link
                        to="/accounts/roles"
                        className="dashboard-management-card"
                    >

                        <div className="dashboard-management-top">

                            <span className="dashboard-management-label">
                                {t(
                                    "dashboard.management.roles.label"
                                )}
                            </span>

                            <span className="dashboard-management-arrow">
                                →
                            </span>

                        </div>

                        <strong>
                            {t(
                                "dashboard.management.roles.title"
                            )}
                        </strong>

                        <p>
                            {t(
                                "dashboard.management.roles.description"
                            )}
                        </p>

                    </Link>


                    <Link
                        to="/accounts/invitations"
                        className="dashboard-management-card"
                    >

                        <div className="dashboard-management-top">

                            <span className="dashboard-management-label">
                                {t(
                                    "dashboard.management.invitations.label"
                                )}
                            </span>

                            <span className="dashboard-management-arrow">
                                →
                            </span>

                        </div>

                        <strong>
                            {t(
                                "dashboard.management.invitations.title"
                            )}
                        </strong>

                        <p>
                            {t(
                                "dashboard.management.invitations.description"
                            )}
                        </p>

                    </Link>


                    <Link
                        to="/landing"
                        className="dashboard-management-card"
                    >

                        <div className="dashboard-management-top">

                            <span className="dashboard-management-label">
                                {t(
                                    "dashboard.management.landing.label"
                                )}
                            </span>

                            <span className="dashboard-management-arrow">
                                →
                            </span>

                        </div>

                        <strong>
                            {t(
                                "dashboard.management.landing.title"
                            )}
                        </strong>

                        <p>
                            {t(
                                "dashboard.management.landing.description"
                            )}
                        </p>

                    </Link>

                </div>

            </section>


            {/* =====================================
                Website Services
            ====================================== */}

            <section className="dashboard-section">

                <div className="dashboard-section-heading">

                    <div>

                        <span className="dashboard-section-eyebrow">
                            {t(
                                "dashboard.websiteServices.eyebrow"
                            )}
                        </span>
                        <h2>
                            {t(
                                "dashboard.websiteServices.title"
                            )}
                        </h2>

                        <p>
                            {t(
                                "dashboard.websiteServices.description"
                            )}
                        </p>

                    </div>

                </div>


                {servicesError && (

                    <div className="dashboard-service-error">
                        {servicesError}
                    </div>

                )}


                <div className="dashboard-services">

                    <div className="dashboard-service-card">

                        <div className="dashboard-service-info">

                            <div className="dashboard-service-heading">

                                <span
                                    className={
                                        buyingEnabled
                                            ? "dashboard-service-indicator active"
                                            : "dashboard-service-indicator"
                                    }
                                />

                                <strong>
                                    {t(
                                        "dashboard.websiteServices.buying.title"
                                    )}
                                </strong>

                            </div>

                            <span>
                                {t(
                                    "dashboard.websiteServices.buying.description"
                                )}
                            </span>

                        </div>


                        <label className="dashboard-switch">

                            <input
                                type="checkbox"
                                checked={buyingEnabled}
                                disabled={servicesLoading}
                                onChange={
                                    handleBuyingToggle
                                }
                            />

                            <span className="dashboard-switch-slider" />

                        </label>

                    </div>


                    <div className="dashboard-service-card">

                        <div className="dashboard-service-info">

                            <div className="dashboard-service-heading">

                                <span
                                    className={
                                        sellingEnabled
                                            ? "dashboard-service-indicator active"
                                            : "dashboard-service-indicator"
                                    }
                                />

                                <strong>
                                    {t(
                                        "dashboard.websiteServices.selling.title"
                                    )}
                                </strong>

                            </div>

                            <span>
                                {t(
                                    "dashboard.websiteServices.selling.description"
                                )}
                            </span>

                        </div>


                        <label className="dashboard-switch">

                            <input
                                type="checkbox"
                                checked={sellingEnabled}
                                disabled={servicesLoading}
                                onChange={
                                    handleSellingToggle
                                }
                            />

                            <span className="dashboard-switch-slider" />

                        </label>

                    </div>

                </div>

            </section>
            {/* =====================================
                Customer Requests
            ====================================== */}

            <section className="dashboard-section">

                <div className="dashboard-section-heading">

                    <div>

                        <span className="dashboard-section-eyebrow">
                            {t("dashboard.requests.eyebrow")}
                        </span>

                        <h2>
                            {t("dashboard.requests.title")}
                        </h2>

                        <p>
                            {t("dashboard.requests.description")}
                        </p>

                    </div>

                </div>


                <div className="dashboard-request-links">

                    <Link
                        to="/requests/search"
                        className="dashboard-request-card"
                    >

                        <div>

                            <span>
                                {t("dashboard.requests.search")}
                            </span>

                            <strong>
                                0
                            </strong>

                        </div>

                        <span className="dashboard-request-arrow">
                            →
                        </span>

                    </Link>


                    <Link
                        to="/requests/sale"
                        className="dashboard-request-card"
                    >

                        <div>

                            <span>
                                {t("dashboard.requests.sale")}
                            </span>

                            <strong>
                                0
                            </strong>

                        </div>

                        <span className="dashboard-request-arrow">
                            →
                        </span>

                    </Link>

                </div>

            </section>

        </div>
    );
}


export default Dashboard;