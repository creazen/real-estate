import { apiRequest } from "./api";


export async function getGovernorates() {
    return await apiRequest(
        "/properties/governorates/"
    );
}


export async function createGovernorate(name) {
    return await apiRequest(
        "/properties/governorates/",
        {
            method: "POST",
            body: {
                name,
            },
        }
    );
}


export async function updateGovernorate(id, name) {
    return await apiRequest(
        `/properties/governorates/${id}/`,
        {
            method: "PUT",
            body: {
                name,
            },
        }
    );
}


export async function deleteGovernorate(id) {
    return await apiRequest(
        `/properties/governorates/${id}/`,
        {
            method: "DELETE",
        }
    );
}