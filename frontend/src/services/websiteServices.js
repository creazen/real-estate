import { apiRequest } from "./api";


export async function getWebsiteServices() {
    return await apiRequest("/dashboard/services/");
}


export async function updateWebsiteServices(
    buyingEnabled,
    sellingEnabled
) {
    return await apiRequest("/dashboard/services/", {
        method: "PUT",
        body: {
            buying_enabled: buyingEnabled,
            selling_enabled: sellingEnabled,
        },
    });
}