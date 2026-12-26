/**
 * Descifra un archivo creado con scripts/cifrar-entradas.mjs.
 * La clave no está en el código: si es incorrecta, el descifrado falla.
 */
export async function openVault(data: ArrayBuffer, password: string): Promise<ArrayBuffer> {
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password.trim().toLowerCase()),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: data.slice(0, 16), iterations: 600_000, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(16, 28) }, key, data.slice(28));
}
