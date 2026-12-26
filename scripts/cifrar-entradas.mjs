// Cifra el PDF de entradas para publicarlo: node scripts/cifrar-entradas.mjs <pdf> <clave>
// La web lo descifra con la misma clave (sin distinguir mayúsculas).
import { readFileSync, writeFileSync } from 'node:fs';

const [source, password] = process.argv.slice(2);
if (!source || !password) {
  console.error('Uso: node scripts/cifrar-entradas.mjs <archivo.pdf> <clave>');
  process.exit(1);
}

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const material = await crypto.subtle.importKey(
  'raw',
  new TextEncoder().encode(password.trim().toLowerCase()),
  'PBKDF2',
  false,
  ['deriveKey'],
);
// Las iteraciones deben coincidir con src/app/core/vault.ts
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: 600_000, hash: 'SHA-256' },
  material,
  { name: 'AES-GCM', length: 256 },
  false,
  ['encrypt'],
);
const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, readFileSync(source));
writeFileSync('public/downloads/entradas.enc', Buffer.concat([salt, iv, Buffer.from(data)]));
console.log('Listo: public/downloads/entradas.enc');
