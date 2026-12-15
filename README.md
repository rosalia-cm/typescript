# Práctica 4 - TypeScript

Repositorio de los laboratorios 1 y 2 de la Práctica 4. El Laboratorio 3 se desarrollará en un repositorio independiente llamado `react`.

## Estructura

- `modulo-1/`: tipos primitivos, inferencia, arrays, tuplas y funciones matemáticas.
- `modulo-2/`: modelado de dominio, interfaces, uniones discriminadas y servicios genéricos.

Ambos módulos usan TypeScript estricto con `target: ES2022`, `module: NodeNext`, `rootDir: ./src` y `outDir: ./dist`.

## Requisitos

- Node.js
- npm
- TypeScript y `tsx` instalados como dependencias de desarrollo

## Instalación

```bash
npm install
```

## Ejecución

```bash
npx tsx modulo-1/src/index.ts
npx tsx modulo-2/src/index.ts
```

## Compilación y comprobación

```bash
npx tsc -p modulo-1/tsconfig.json
npx tsc -p modulo-2/tsconfig.json
npx tsc -p modulo-1/tsconfig.json --noEmit
npx tsc -p modulo-2/tsconfig.json --noEmit
```

Las compilaciones generan JavaScript en `modulo-1/dist/` y `modulo-2/dist/`. La comprobación con `--noEmit` permite validar los tipos sin generar archivos.

## Documentación

- [Módulo 1: inicialización y lógica pura](modulo-1/docs/README.md)
- [Módulo 2: modelado de datos y patrones](modulo-2/docs/README.md)