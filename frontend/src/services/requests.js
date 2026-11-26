import { apiRequest } from "./api";


export async function createSearchRequest(data) {

    return await apiRequest("/requests/search/", {
        method: "POST",
        body: data,
    });

}


export async function createSaleRequest(data) {

    return await apiRequest("/requests/sale/", {
        method: "POST",
        body: data,
    });

}