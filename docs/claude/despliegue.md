# Despliegue en Vercel

Se publica con el conector de Vercel. No hace falta archivo de configuración: Vercel detecta Angular.

Si pide los datos a mano:

| Campo | Valor |
|---|---|
| Framework | Angular |
| Comando de build | `npm run build` |
| Carpeta de salida | `dist/force-landing/browser` |
| Node | 24.x |

Las entradas se publican cifradas (`public/downloads/entradas.enc`).
