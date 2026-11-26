import {
    BrowserRouter,
    Route,
    Routes,
} from "react-router-dom";

import ForgetPassword from "./pages/Auth/ForgetPassword";
import ResetPassword from "./pages/Auth/ResetPassword";
import AdminLogin from "./pages/Auth/AdminLogin";

import ProtectedRoute from "./components/ProtectedRoute";

import AcceptInvitation from "./pages/Accounts/AcceptInvitation";

import Layout from "./components/layout/Layout";
import PublicLayout from "./components/public/PublicLayout";

import Invitations from "./pages/Accounts/Invetations";

import AboutUs from "./pages/Public/About";
import Dashboard from "./pages/Dashboard/Dashboard";
import FindProperty from "./pages/Public/FindProperty";

import Governrates from "./pages/Properties/Governrates";
import PropertyList from "./pages/Properties/PropertyList";
import PropertyCreate from "./pages/Properties/PropertyCreate";
import PropertyDetails from "./pages/Properties/PropertyDetails";
import PropertyEdit from "./pages/Properties/PropertyEdit";

import PublicPropertyDetails from "./pages/Public/PropertyDetails";

import SaleRequests from "./pages/Requests/SaleRequests";
import SearchRequests from "./pages/Requests/SearchRequests";
import RequestDetails from "./pages/Requests/RequestDetails";

import Properties from "./pages/Public/AvailableProperties";

import LandingSettings from "./pages/Landing/LandingSettings";
import PropertyRequest from "./pages/Public/PropertyRequest";

import Users from "./pages/Accounts/Users";
import Roles from "./pages/Accounts/Roles";

import Home from "./pages/Public/Home";
import SellProperty from "./pages/Public/SellProperty";

import NotFound from "./pages/Errors/NotFound";
import Forbidden from "./pages/Errors/Forbidden";
import ServerError from "./pages/Errors/ServerError";
import ServiceUnavailable from "./pages/Errors/ServiceUnavailable";


function App() {

    return (
        <BrowserRouter>

            <Routes>

                {/* =========================
                    Public Website
                ========================= */}

                <Route
                    path="/property-request/:id"
                    element={
                        <PublicLayout>
                            <PropertyRequest />
                        </PublicLayout>
                    }
                />

                <Route
                    path="/accept-invitation"
                    element={
                        <AcceptInvitation />
                    }
                />

                <Route
                    path="/available-properties/:id"
                    element={
                        <PublicLayout>
                            <PublicPropertyDetails />
                        </PublicLayout>
                    }
                />

                <Route
                    path="/available-properties"
                    element={
                        <PublicLayout>
                            <Properties />
                        </PublicLayout>
                    }
                />

                <Route
                    path="/"
                    element={
                        <PublicLayout>
                            <Home />
                        </PublicLayout>
                    }
                />

                <Route
                    path="/about"
                    element={
                        <PublicLayout>
                            <AboutUs />
                        </PublicLayout>
                    }
                />

                <Route
                    path="/find-property"
                    element={
                        <PublicLayout>
                            <FindProperty />
                        </PublicLayout>
                    }
                />

                <Route
                    path="/sell-property"
                    element={
                        <PublicLayout>
                            <SellProperty />
                        </PublicLayout>
                    }
                />
                {/* =========================
                    Admin Authentication
                ========================= */}

                <Route
                    path="/admin/login"
                    element={
                        <AdminLogin />
                    }
                />

                <Route
                    path="/admin/forgot-password"
                    element={
                        <ForgetPassword />
                    }
                />

                <Route
                    path="/admin/reset-password"
                    element={
                        <ResetPassword />
                    }
                />


                {/* =========================
                    Error Pages
                ========================= */}

                <Route
                    path="/error/403"
                    element={
                        <Forbidden />
                    }
                />

                <Route
                    path="/error/404"
                    element={
                        <NotFound />
                    }
                />

                <Route
                    path="/error/500"
                    element={
                        <ServerError />
                    }
                />

                <Route
                    path="/error/503"
                    element={
                        <ServiceUnavailable />
                    }
                />


                {/* =========================
                    Protected Admin Dashboard
                ========================= */}

                <Route
                    element={
                        <ProtectedRoute />
                    }
                >

                    {/* Dashboard */}

                    <Route
                        path="/dashboard"
                        element={
                            <Layout>
                                <Dashboard />
                            </Layout>
                        }
                    />


                    {/* =========================
                        Properties
                    ========================= */}

                    <Route
                        path="/properties"
                        element={
                            <Layout>
                                <PropertyList />
                            </Layout>
                        }
                    />

                    <Route
                        path="/properties/create"
                        element={
                            <Layout>
                                <PropertyCreate />
                            </Layout>
                        }
                    />

                    <Route
                        path="/governorates"
                        element={
                            <Layout>
                                <Governrates />
                            </Layout>
                        }
                    />

                    <Route
                        path="/properties/:id"
                        element={
                            <Layout>
                                <PropertyDetails />
                            </Layout>
                        }
                    />

                    <Route
                        path="/properties/:id/edit"
                        element={
                            <Layout>
                                <PropertyEdit />
                            </Layout>
                        }
                    />


                    {/* =========================
                        Requests
                    ========================= */}

                    <Route
                        path="/requests/sale"
                        element={
                            <Layout>
                                <SaleRequests />
                            </Layout>
                        }
                    />
                    <Route
                        path="/requests/search"
                        element={
                            <Layout>
                                <SearchRequests />
                            </Layout>
                        }
                    />

                    <Route
                        path="/requests/:id"
                        element={
                            <Layout>
                                <RequestDetails />
                            </Layout>
                        }
                    />


                    {/* =========================
                        Landing Settings
                    ========================= */}

                    <Route
                        path="/landing"
                        element={
                            <Layout>
                                <LandingSettings />
                            </Layout>
                        }
                    />


                    {/* =========================
                        Accounts
                    ========================= */}

                    <Route
                        path="/accounts/users"
                        element={
                            <Layout>
                                <Users />
                            </Layout>
                        }
                    />

                    <Route
                        path="/accounts/roles"
                        element={
                            <Layout>
                                <Roles />
                            </Layout>
                        }
                    />

                    <Route
                        path="/accounts/invitations"
                        element={
                            <Layout>
                                <Invitations />
                            </Layout>
                        }
                    />

                </Route>


                {/* =========================
                    Unknown Routes
                ========================= */}

                <Route
                    path="*"
                    element={
                        <NotFound />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}


export default App;