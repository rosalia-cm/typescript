# Módulo 2 - Modelado de datos y acceso genérico

## Objetivo

Modelar entidades universitarias, representar estados con una unión discriminada y simular respuestas de una API con tipos genéricos.

## Interfaces y tipos

`Estudiante` y `Asignatura` son interfaces porque representan contratos estructurales de objetos de dominio. Sus identificadores usan `readonly`, por lo que no deberían modificarse después de crear la entidad.

`EstadoMatricula` es un type alias formado por una unión. Contiene exactamente los estados:

- `MatriculaActiva`
- `MatriculaSuspendida`
- `MatriculaFinalizada`

La propiedad `tipo` actúa como discriminante. `generarReporte` usa `switch` sobre ese valor para tratar los tres estados del Laboratorio 2. El análisis exhaustivo con `never` se reserva para el Laboratorio 3.

## Respuesta genérica

`RespuestaAPI<T>` define un contrato común para las respuestas: código HTTP, éxito, datos y errores opcionales. `obtenerRecurso<T>(endpoint)` usa el genérico `T` para indicar el tipo esperado sin duplicar la lógica de la consulta.

La simulación valida el endpoint y comprueba, mediante guardas de tipo, que la estructura de los datos conocidos corresponde a `Estudiante[]` o `Asignatura[]` antes de resolver la promesa.

Sin embargo, la aserción usada al convertir los datos simulados al genérico `T` no garantiza que el tipo solicitado se corresponda realmente con el recurso asociado al `endpoint`. Por ejemplo, una llamada con `/estudiantes` y un genérico incorrecto podría mantenerse en la compilación aunque no represente el contrato real. La validación mediante guardas aporta seguridad para las estructuras conocidas, pero no sustituye la asociación verificable entre cada endpoint y su tipo de dominio. En una implementación real, esta correspondencia debería validarse o tiparse de forma más estricta.

## Ejecución

Desde la raíz:

```bash
npx tsx modulo-2/src/index.ts
```

## Compilación

```bash
npx tsc -p modulo-2
```

## Comprobar errores

```bash
npx tsc -p modulo-2 --noEmit
```

