# 05 — Flujo de Certificación (Constancia Digital)

Cuando el alumno aprueba el quiz (y el pago está confirmado), se genera la **Constancia
Digital de Capacitación**, conforme a la Disposición SRT DI-2022-129935649.

## Campos obligatorios de la norma (se completan automáticamente)
- **Fecha de la capacitación** (`fecha_emision`)
- **Temática/s abordada/s** (título del curso)
- **Nombre del capacitador** (Leandro Schenone — Lic. en Higiene y Seguridad,
  Mat. CPHS 000152 PBA)
- **Lista del personal que recibió la capacitación** (el alumno: DNI + nombre)
- **Modalidad**: virtual asincrónica / presencial
- **Campo de observaciones**: reserva de identidad para comentarios del alumno.

## Pasos de generación
1. El alumno aprueba el quiz (umbral de nota configurable).
2. El sistema arma el PDF de la constancia con los campos de ley + la firma.
3. Se calcula un **hash** (SHA-256) del documento → garantiza **integridad** (si alguien
   lo edita, el hash no coincide).
4. Se aplica **sellado de tiempo (RFC 3161 / TSA)** → da **fecha cierta** de emisión.
5. Se genera un **código QR** que apunta al endpoint público de verificación:
   `https://plataforma/verificar?hash=...`
6. El alumno descarga el PDF y/o comparte el link de verificación.

## Niveles de firma (definir según doc 07)
- **Nivel A (básico, ya viable):** imagen de firma + hash + timestamp + QR. Cumple el
  espíritu de la norma (autenticidad/integridad) sin PKI.
- **Nivel B (ideal, si el cliente tiene certificado digital):** firma criptográfica real
  (PKI) del PDF con el `.pfx`/`.p12` de Leandro (emitido por ARSAT / AC Argentina) +
  timestamp + QR. Es la "firma por doble llave / token" que menciona la norma, hecha real.

## Verificación (punto 4 de la norma — acceso a auditoría)
- Cualquier empleador, A.R.T. o SRT escanea el QR o entra al link.
- El endpoint compara el hash almacenado en la nube y responde:
  **"Constancia auténtica. Emitida por Leandro Schenone (Mat. CPHS 000152 PBA) el
  <fecha> para <nombre/DNI> en el curso <temática>, modalidad <X>."**
- Si el PDF fue alterado, el hash no coincide → "Constancia NO válida".

## Almacenamiento
- El PDF y el hash quedan en el **almacén en la nube** (Postgres + storage) con respaldo,
  para consulta/auditoría (puntos 3 y 4 de la norma).
