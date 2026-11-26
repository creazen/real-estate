import { apiRequest } from "./api";


export async function login(
    username,
    password
) {

    const data = await apiRequest(
        "/accounts/token/",
        {
            method: "POST",

            body: {
                username,
                password,
            },
        }
    );


    localStorage.setItem(
        "access_token",
        data.access
    );


    localStorage.setItem(
        "refresh_token",
        data.refresh
    );


    return data;
}


export function logout() {

    localStorage.removeItem(
        "access_token"
    );

    localStorage.removeItem(
        "refresh_token"
    );
}


export function isAuthenticated() {

    return Boolean(
        localStorage.getItem(
            "access_token"
        )
    );
}