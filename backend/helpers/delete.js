import { peticionAPI } from '../services/apiService.js';

export const eliminarTareaServidor = async (id) => {
    return await apiRequest(`/${id}`, 'DELETE');
};