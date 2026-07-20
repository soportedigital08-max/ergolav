# 01 — Alcance y Objetivos

## Objetivo general
Construir una **plataforma online simple** donde cualquier persona (con o sin experiencia
digital) pueda:
1. Comprar/abonar una capacitación.
2. Acceder al curso (video + evaluación) de forma asincrónica.
3. Recibir una **Constancia Digital de Capacitación** con respaldo regulatorio SRT,
   que avale haber culminado el curso, válida ante empleadores y A.R.T.

Además, la plataforma debe permitir (aunque hoy no se use) **registrar capacitaciones
presenciales** en el mismo módulo de constancia.

## Principios de diseño
- **Baja carga cognitiva:** ingreso sin fricción, pantallas limpias, "ver video →
  responder → certificado". Pensado para cualquier nivel de usuario.
- **Cumplimiento norma SRT:** cada constancia lleva los campos de ley y un mecanismo de
  autenticidad/integridad (ver docs 05 y 06).
- **Disponibilidad 24/7 automática**, con vía alternativa de alta asistida por ERGOLAV.

## Requisitos confirmados con el cliente
1. **Virtual + presencial:** la plataforma debe soportar ambas modalidades de inscripción
   de constancias.
2. **Identidad flexible:** el usuario puede darse de alta solo (self-service) o pedir que
   ERGOLAV lo registre (vía asistida). El DNI es el mecanismo de autenticidad (la huella,
   facial y SID **no son obligatorios** — ver doc 06).
3. **Firma digital:** se cuenta con la firma de Leandro Schenone. Falta confirmar si existe
   el certificado digital real (`.pfx`/`.p12`) para firma criptográfica (ver doc 07).
4. **Pago obligatorio:** la capacitación se abona **sí o sí** antes de acceder. Medios:
   **Mercado Pago** y **transferencia bancaria** (confirmada por ERGOLAV).
|5. **Capacitación personal y única:** cada inscripción está atada a **un DNI**. Si una
|   empresa compra N capacitaciones, son N cupones para N DNIs distintos; cada persona hace
|   **su propio** curso y recibe **su propio** certificado.
|6. **Acceso corporativo por código (cupón simple):** soporte para empresas que compran
|   capacitaciones fuera del sistema, usando **códigos individuales de uso único** (ej.
|   `ERGO-AB12CD`) que habilitan el acceso a un curso. Cada código corresponde a **una
|   única inscripción (1 DNI)**. No es un sistema complejo de empresas: es un cupón
|   que, al usarse en el registro, marca la inscripción como pagada.
|7. **Stack:** usar **Vercel** (evaluar cuenta). Videos en **YouTube** (no listado),
   embebidos solo dentro de la pantalla del curso ya pagado.
7. **Presupuesto:** empezar **todo gratuito**; si algo requiere pago, proponer la opción
   más económica con posibilidad de escalar (ver doc 08).

## Qué es el MVP (Producto Mínimo Viable)
- Catálogo de cursos (empezar con los ya existentes).
- Alta de usuario por DNI + nombre + empresa.
- Pago (MP / transferencia) que habilita el acceso al video + quiz.
- Generación y descarga de la Constancia Digital (PDF + QR de verificación).
- Panel interno de ERGOLAV: altas manuales, carga de presenciales, confirmación de
  transferencias, firma de certificados.
- **Acceso corporativo por código (cupón simple):** el admin genera códigos de uso
  único (ej. `ERGO-AB12CD`); una empresa los compra fuera del sistema y cada
  código habilita a un DNI una inscripción pagada a un curso.
- Endpoint público de **verificación** de certificados (para A.R.T. / SRT / empleador).

## Fuera de alcance del MVP (a futuro)
- Integración con SID / identidad facial / huella (no obligatorio por norma).
- App móvil nativa (el sitio web responsive alcanza).
- Auto-hospedaje de videos con URL firmada (YouTube no-listado alcanza para arrancar).
- LMS complejo con seguimiento de tiempo de video, foros, etc.
