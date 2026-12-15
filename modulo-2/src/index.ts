import { obtenerRecurso } from "./services/api-client.js";
import { generarReporte } from "./domain/generar-reporte.js";

import type { Estudiante } from "./domain/types/estudiante.js";
import type { Asignatura } from "./domain/types/asignatura.js";
import type { EstadoMatricula } from "./domain/types/matricula.js";

/**
 * Ejecuta las pruebas del laboratorio 2 y muestra resultados en consola.
 */
async function ejecutarPruebas(): Promise<void> {

    // 1. Consultar estudiantes
    try {
        const respuesta = await obtenerRecurso<Estudiante[]>("/estudiantes");

        console.log("Estudiantes:", respuesta.datos);
    } catch (error) {
        console.error("Error al obtener estudiantes:", error);
    }

    // 2. Consultar asignaturas
    try {
        const respuesta = await obtenerRecurso<Asignatura[]>("/asignaturas");

        console.log("Asignaturas:", respuesta.datos);
    } catch (error) {
        console.error("Error al obtener asignaturas:", error);
    }

    // 3. Consultar un recurso inexistente
    try {
        await obtenerRecurso<Estudiante[]>("/profesores");
    } catch (error) {
        console.error("Error esperado:", error);
    }

    // 4. Consultar con un endpoint vacío
    try {
        await obtenerRecurso<Estudiante[]>(" ");
    } catch (error) {
        console.error("Error esperado:", error);
    }

    // 5. Probar generarReporte()
    const matriculaActiva: EstadoMatricula = {
        tipo: "ACTIVA",
        asignaturas: [
            {
                id: "ASIG-001",
                nombre: "Programación",
                creditos: 6,
                curso: 1,
                obligatoria: true
            }
        ]
    };

    const matriculaSuspendida: EstadoMatricula = {
        tipo: "SUSPENDIDA",
        motivo: "Documentación pendiente"
    };

    const matriculaFinalizada: EstadoMatricula = {
        tipo: "FINALIZADA",
        notaMedia: 8.5
    };

    console.log(generarReporte(matriculaActiva));
    console.log(generarReporte(matriculaSuspendida));
    console.log(generarReporte(matriculaFinalizada));
}

ejecutarPruebas();