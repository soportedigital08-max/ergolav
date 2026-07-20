# 06 — Identidad y Norma SRT

## Qué dice la norma (Disposición DI-2022-129935649, SRT)
Establece **estándares** para la Constancia Digital de Capacitación:
1. **Registro:** fecha, temática, capacitador, lista de personal, modalidad, observaciones.
2. **Validación:** vía APIs/REST seguras.
3. **Almacenamiento:** en la nube, con respaldo y protección de datos.
4. **Accesibilidad:** dar acceso al almacén para auditoría de la SRT / A.R.T.
5. **Desarrollo:** herramientas propias o externas, garantizando **identificación y
   autenticidad** de los usuarios (Disp. Gerencia de Prevención N° 2/2021).
6. **Política de seguridad SRT.**

## Aclaración clave: SID, huella y facial NO son obligatorios
En el punto 1 la norma dice textualmente *"Las herramientas **podrán** prever la integración
mediante API… por ejemplo: identificación (DNI, huellas, identificación facial)…"*.

La palabra es **"podrán" (MAY)**. Son **ejemplos opcionales** de integraciones futuras,
**no requisitos**. Lo único obligatorio es contar con *"un adecuado mecanismo para la
identificación y autenticidad de los usuarios"*.

## Por qué el DNI alcanza
- El alta por **DNI + nombre + empresa** + el **"Asumo el compromiso"** del quiz +
  la **firma/hash/timestamp** de la constancia cumplen ese mecanismo de identificación y
  autenticidad.
- **SID (Sistema de Identidad Digital, Argentina.gob.ar):** cédula digital del Estado.
  Integrarlo exige ser desarrollador autorizado por el gobierno → fuera de alcance MVP.
- **Huella digital:** requiere hardware biométrico en el dispositivo del usuario →
  inviable en web para un proveedor chico.
- **Facial:** requiere credenciales RENAPER gubernamentales (liveness) → también fuera de
  alcance y over-engineering para MVP.

## Vía asistida (24/7 + respaldo humano)
Si el usuario no puede registrarse solo, la plataforma ofrece un botón
*"No puedo registrarme / quiero que ERGOLAV me dé de alta"* → un panel interno donde el
equipo de ERGOLAV completa el alta a mano (cubre también lo presencial). Esto garantiza
que el sistema funcione las 24/7 pero con red de seguridad humana.

## Conclusión
Para que el certificado tenga respaldo regulatorio **no hace falta huella ni facial ni SID**.
El **DNI + constancia firmada/hasheada/timestamped + QR de verificación** es suficiente y
es la base del MVP. Lo biométrico/gubernamental queda como mejora futura opcional.
