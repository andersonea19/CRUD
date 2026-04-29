import { peticionAPI } from '../services/apiService.js';

export const actualizarTareaServidor = async (id, nuevoTitulo) => {
    return await apiRequest(`/${id}`, 'PATCH', {
        title: nuevoTitulo
    });
};