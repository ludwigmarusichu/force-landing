# Decisiones

- **Música:** MP3 recortado que entregó Ludwig (`public/fates-sound-cut.mp3`), en bucle, con un botón para pausar. Reemplaza al reproductor de YouTube. Recortar una pista no elimina su copyright.
- **Arte:** original. No se usan personajes, fotogramas ni logotipos de Star Wars. Es un homenaje personal, no oficial.
- **Hosting:** Vercel, con la página marcada como `noindex`. No es privacidad real: quien tenga el enlace puede entrar y descargar el PDF.
- **Entradas:** el PDF se publica cifrado (AES-GCM) y el navegador lo descifra con la clave, que no está en el código y se escribe en un modal con un villano original. Reemplaza a la contraseña del PDF, que falló en el celular. Requiere HTTPS o localhost.
