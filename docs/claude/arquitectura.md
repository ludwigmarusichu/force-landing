# Arquitectura

Angular 22, componentes standalone y signals. Una sola página: sin router, sin SSR, sin librerías de UI.

```
src/app/
  app.ts                  orquesta: puerta de entrada y secciones
  core/content.ts         TODOS los textos, el video y la ruta del PDF
  core/music.service.ts   reproduce el MP3 local
  core/vault.ts           descifra las entradas
  sections/               intro-gate, opening-crawl, episodes, duality, download
  shared/                 starfield, saber-divider, holo-player, image-compare, key-modal, dark-lord
src/styles/               _tokens.scss, _breakpoints.scss
public/                   fates-sound-cut.mp3 y downloads/ (entradas cifradas)
```

## Comandos
- `npm start`: desarrollo en http://localhost:4200
- `npm run build`: producción en `dist/force-landing/browser`
- `npm test -- --watch=false`: pruebas
