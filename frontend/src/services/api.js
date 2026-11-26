const API_BASE_URL = "/api";


/* ==========================================
   Authentication Logout / Redirect
========================================== */

export function logout() {

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    if (
        window.location.pathname !== "/admin/login"
    ) {
        window.location.href = "/admin/login";
    }
}


/* ==========================================
   API Error
========================================== */

class ApiError extends Error {

    constructor(message, status) {

        super(message);

        this.name = "ApiError";
        this.status = status;
    }
}


/* ==========================================
   Refresh Access Token
========================================== */

async function refreshAccessToken() {

    const refreshToken =
        localStorage.getItem("refresh_token");


    if (!refreshToken) {
        return null;
    }


    try {

        const response = await fetch(
            `${API_BASE_URL}/accounts/token/refresh/`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    refresh: refreshToken,
                }),
            }
        );


        const data = await response
            .json()
            .catch(() => null);


        if (
            !response.ok ||
            !data?.access
        ) {

            localStorage.removeItem(
                "access_token"
            );

            localStorage.removeItem(
                "refresh_token"
            );

            return null;
        }


        localStorage.setItem(
            "access_token",
            data.access
        );


        return data.access;


    } catch {

        return null;
    }
}


/* ==========================================
   Standard Request
========================================== */

async function makeRequest(
    endpoint,
    {
        method = "GET",
        body,
        token,
    } = {}
) {

    const headers = {
        "Content-Type": "application/json",
    };


    if (token) {

        headers.Authorization =
            `Bearer ${token}`;
    }


    return fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            method,
            headers,

            body: body
                ? JSON.stringify(body)
                : undefined,
        }
    );
}


/* ==========================================
   API Request
========================================== */

export async function apiRequest(
    endpoint,
    {
        method = "GET",
        body,
    } = {}
) {

    let token =
        localStorage.getItem(
            "access_token"
        );


    let response =
        await makeRequest(
            endpoint,
            {
                method,
                body,
                token,
            }
        );


    /*
     * Access token expired.
     * Try to refresh it.
     *
     * Do not try refreshing while
     * performing the login request itself.
     */

    if (
        response.status === 401 &&
        endpoint !== "/accounts/token/"
    ) {

        const newToken =
            await refreshAccessToken();


        if (newToken) {

            response =
                await makeRequest(
                    endpoint,
                    {
                        method,
                        body,
                        token: newToken,
                    }
                );

        } else {

            logout();

            throw new ApiError(
                "Your session has expired.",
                401
            );
        }
    }


    const data =
        await response
            .json()
            .catch(() => null);


    /* ==========================================
       Unauthorized
    ========================================== */

    if (response.status === 401) {

        if (
            endpoint !== "/accounts/token/"
        ) {
        logout();
        }


        throw new ApiError(
            data?.detail ||
            "Invalid username or password.",
            401
        );
    }


    /* ==========================================
       Forbidden
    ========================================== */

    if (response.status === 403) {

        window.location.href =
            "/error/403";


        throw new ApiError(
            data?.detail ||
            "You do not have permission to perform this action.",
            403
        );
    }


    /* ==========================================
       Server Error
    ========================================== */

    if (response.status === 500) {

        window.location.href =
            "/error/500";


        throw new ApiError(
            data?.detail ||
            "Something went wrong on the server.",
            500
        );
    }


    /* ==========================================
       Service Unavailable
    ========================================== */

    if (response.status === 503) {

        window.location.href =
            "/error/503";


        throw new ApiError(
            data?.detail ||
            "The service is temporarily unavailable.",
            503
        );
    }


    /* ==========================================
       Other Errors
    ========================================== */

    if (!response.ok) {

        throw new ApiError(
            data?.detail ||
            "Something went wrong.",
            response.status
        );
    }


    return data;
}


/* ==========================================
   Multipart Request
========================================== */

async function makeMultipartRequest(
    endpoint,
    {
        method = "POST",
        body,
        token,
    } = {}
) {

    const headers = {};


    if (token) {

        headers.Authorization =
            `Bearer ${token}`;
    }


    return fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            method,
            headers,
            body,
        }
    );
}


/* ==========================================
   Multipart API Request
========================================== */

export async function apiMultipartRequest(
    endpoint,
    {
        method = "POST",
        body,
    } = {}
) {

    let token =
        localStorage.getItem(
            "access_token"
        );


    let response =
        await makeMultipartRequest(
            endpoint,
            {
                method,
                body,
                token,
            }
        );


    /*
     * Access token expired.
     */

    if (
        response.status === 401 &&
        endpoint !== "/accounts/token/"
    ) {

        const newToken =
            await refreshAccessToken();


        if (newToken) {

            response =
                await makeMultipartRequest(
                    endpoint,
                    {
                        method,
                        body,
                        token: newToken,
                    }
                );

        } else {

            logout();

            throw new ApiError(
                "Your session has expired.",
                401
            );
        }
    }


    const data =
        await response
            .json()
            .catch(() => null);


    /* ==========================================
       Unauthorized
    ========================================== */

    if (response.status === 401) {

        if (
            endpoint !== "/accounts/token/"
        ) {

            logout();
        }


        throw new ApiError(
            data?.detail ||
            "Unauthorized request.",
            401
        );
    }


    /* ==========================================
       Forbidden
    ========================================== */

    if (response.status === 403) {

        window.location.href =
            "/error/403";
            throw new ApiError(
            data?.detail ||
            "You do not have permission to perform this action.",
            403
        );
    }


    /* ==========================================
       Server Error
    ========================================== */

    if (response.status === 500) {

        window.location.href =
            "/error/500";


        throw new ApiError(
            data?.detail ||
            "Something went wrong on the server.",
            500
        );
    }


    /* ==========================================
       Service Unavailable
    ========================================== */

    if (response.status === 503) {

        window.location.href =
            "/error/503";


        throw new ApiError(
            data?.detail ||
            "The service is temporarily unavailable.",
            503
        );
    }


    /* ==========================================
       Other Errors
    ========================================== */

    if (!response.ok) {

        throw new ApiError(
            data?.detail ||
            "Something went wrong.",
            response.status
        );
    }


    return data;
}