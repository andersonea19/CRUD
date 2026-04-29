// import { obtenerTareas } from "./backend/helpers/get.js";
// import { crearTareaServidor } from "./backend/helpers/post.js";
// import { eliminarTareaServidor } from "./backend/helpers/delete.js";
// import { actualizarTareaServidor } from "./backend/helpers/update.js";

// const listaDOM = document.getElementById('tareas__lista');
// const formulario = document.getElementById('formularioTarea');
// const inputTarea = document.getElementById('campo_mensajes');

// // leer o cargar tareas en el inicio de toda esta tavuel
// const cargarMostrarTareas = async () => {
//     try {
//         const tareas = await obtenerTareas(5);
//         listaDOM.innerHTML = '';
//         tareas.forEach(tarea => agregarTareaAlDOM(tarea));
//     } catch (error) {
//         console.error("Error al cargar:", error);
//     }
// };

// // create (guardar nueva tarea)
// formulario.addEventListener('submit', async (e) => {
//     e.preventDefault();
//     console.log("formulario atrapado, la pagina no se va a refrescar");
    
//     const texto = inputTarea.value.trim();
//     if (!texto) return;

//     try {
//         const nueva = await crearTareaServidor(texto);
//         agregarTareaAlDOM(nueva, true);
//         inputTarea.value = '';
//     } catch (error) {
//         alert("No se pudo guardar");
//     }
// });

// // funcion para pintar el frontend
// const agregarTareaAlDOM = (tarea, alPrincipio = false) => {
//     const li = document.createElement('li');
//     li.id = `tarea-${tarea.id}`;
//     li.innerHTML = `
//         <span class="tarea-texto">${tarea.title}</span>
//         <div class="acciones">
//             <button type="button" class="btn-editar" data-id="${tarea.id}">Editar</button>
//             <button type="button" class="btn-eliminar" data-id="${tarea.id}">Eliminar</button>
//         </div>
//     `;
    
//     if (alPrincipio) listaDOM.prepend(li);
//     else listaDOM.appendChild(li);
// };

// // update y delete
// listaDOM.addEventListener('click', async (e) => {
//     const id = e.target.dataset.id;
//     if (!id) return;

//     // logica para eliminar
//     if (e.target.classList.contains('btn-eliminar')) {
//         if (confirm("¿Borrar esta tarea?")) {
//             await eliminarTareaServidor(id);
//             document.getElementById(`tarea-${id}`).remove(); // Borra del DOM
//         }
//     }

//     // logica para editar 
//     if (e.target.classList.contains('btn-editar')) {
//         const nuevoNombre = prompt("Edite el nombre de la tarea:");
//         if (nuevoNombre && nuevoNombre.trim() !== "") {
//             try {
//                 const actualizada = await actualizarTareaServidor(id, nuevoNombre);
//                 // Actualizamos el texto en el DOM sin recargar
//                 const span = document.querySelector(`#tarea-${id} .tarea-texto`);
//                 span.textContent = actualizada.title;
//             } catch (error) {
//                 alert("Error al actualizar");
//             }
//         }
//     }
// });

// document.addEventListener('DOMContentLoaded', cargarMostrarTareas);

// --- IMPORTACIONES (Revisa que las rutas sean exactas) ---
import { obtenerTareas } from "./backend/helpers/get.js";
import { crearTareaServidor } from "./backend/helpers/post.js";
import { eliminarTareaServidor } from "./backend/helpers/delete.js";
import { actualizarTareaServidor } from "./backend/helpers/update.js";

const listaDOM = document.getElementById('tareas__lista');
const formulario = document.getElementById('formularioTarea'); // Usamos el ID del HTML
const inputTarea = document.getElementById('campo_mensajes');

const cargarMostrarTareas = async () => {
    try {
        console.log("Intentando cargar tareas...");
        const tareas = await obtenerTareas(5);
        listaDOM.innerHTML = '';
        tareas.forEach(tarea => agregarTareaAlDOM(tarea));
        console.log("Tareas cargadas con éxito");
    } catch (error) {
        console.error("Error en la carga inicial:", error);
    }
};

const agregarTareaAlDOM = (tarea, alPrincipio = false) => {
    const li = document.createElement('li');
    li.id = `tarea-${tarea.id}`;
    // IMPORTANTE: type="button" para que no refresquen la página
    li.innerHTML = `
        <span class="tarea-texto">${tarea.title}</span>
        <div class="acciones">
            <button type="button" class="btn-editar" data-id="${tarea.id}">Editar</button>
            <button type="button" class="btn-eliminar" data-id="${tarea.id}">Eliminar</button>
        </div>
    `;
    if (alPrincipio) listaDOM.prepend(li);
    else listaDOM.appendChild(li);
};

// --- EVENTO SUBMIT (EL QUE EVITA QUE SE QUITE LA LISTA) ---
formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); // 1. FRENAMOS LA RECARGA DE UNA
    console.log("Submit detectado - Recarga bloqueada");

    const texto = inputTarea.value.trim();
    if (!texto) {
        console.warn("Input vacío");
        return;
    }

    try {
        console.log("Enviando a post.js...");
        // 2. LLAMAMOS AL NOMBRE CORRECTO: crearTareaServidor
        const nueva = await crearTareaServidor(texto); 
        console.log("Servidor guardó:", nueva);

        // 3. ACTUALIZAMOS EL DOM SIN RECARGAR
        agregarTareaAlDOM(nueva, true);
        inputTarea.value = '';
    } catch (error) {
        console.error("Error al guardar en el servidor:", error);
        alert("Pailas, el servidor no respondió. Mira la consola.");
    }
});

// --- DELEGACIÓN DE EVENTOS PARA ELIMINAR/EDITAR ---
listaDOM.addEventListener('click', async (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('btn-eliminar')) {
        if (confirm("¿Borrar?")) {
            await eliminarTareaServidor(id);
            document.getElementById(`tarea-${id}`).remove();
        }
    }

    if (e.target.classList.contains('btn-editar')) {
        const nuevoNombre = prompt("Nuevo nombre:");
        if (nuevoNombre) {
            const actualizada = await actualizarTareaServidor(id, nuevoNombre);
            const span = document.querySelector(`#tarea-${id} .tarea-texto`);
            span.textContent = actualizada.title;
        }
    }
});

document.addEventListener('DOMContentLoaded', cargarMostrarTareas);