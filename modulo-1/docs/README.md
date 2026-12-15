# Módulo 1 - Inicialización y lógica pura

## Objetivo

Crear una base estricta de TypeScript e implementar funciones estadísticas tipadas.

## Configuración

El módulo utiliza `strict: true`, `target: ES2022`, `module: NodeNext`, `rootDir: ./src` y `outDir: ./dist`. El código fuente se encuentra en `src/`.

## Funciones implementadas

- `calcularMedia(numeros)`: devuelve `number | null` cuando el array está vacío.
- `calcularMediana(numeros)`: no modifica el array original y devuelve `number | null` para arrays vacíos.
- `filtrarAtipicos(numeros, limite)`: filtra los valores cuya distancia a la media no supera el límite.

Las funciones están documentadas con firmas estrictas y manejan casos límite.

## Ejecución

Desde la raíz:

```bash
npx tsx modulo-1/src/index.ts
```

## Compilación

```bash
npx tsc -p modulo-1
```

## Comprobar errores

```bash
npx tsc -p modulo-1 --noEmit
```
