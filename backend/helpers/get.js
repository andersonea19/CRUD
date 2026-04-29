import { peticionAPI } from "../services/apiService.js";

export const obtenerTareas = async (limite = 5) => {
    return await peticionAPI(`?_limit=${limite}`, 'GET')
}