import { peticionAPI } from "../services/apiService.js";

export const crearTareaServidor = async (titulo) => {
    const nuevaTarea = {
        title : titulo,
        completed : false,
        userId : 1
    }
    return await peticionAPI('', 'POST', nuevaTarea)
}