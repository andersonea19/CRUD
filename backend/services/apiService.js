//guardo la url en una constante
const baseURL = 'http://localhost:3000/todos';

export const peticionAPI = async (endpoint = '', method = 'GET', body = null) => {
    const opciones = {
        method,
        headers : {
            'Content-type' : 'application/json; charset=UTF-8'
        }
    }

    if (body) {
        opciones.body = JSON.stringify(body)
    }

    try {
        const response = await fetch (`${baseURL}${endpoint}`, opciones)
        if (!response.ok) throw new Error(`Error: ${response.status}`)
        return await response.json();
    } catch (error) {
        console.error("Falla la comunicación con el servidor", error);
        throw error;
    }
}