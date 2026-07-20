# 03 — Modelo de Datos

Base de datos relacional (Postgres). Entidades principales:

## Entidades
- **Usuario / Alumno**
  - `dni` (PK, único) · `nombre_apellido` · `empresa` · `email` · `telefono`
  - El DNI es la clave de autenticidad (ver doc 06).
- **Empresa**
  - `id` · `razon_social` · `cuit` (opcional)
- **Curso**
  - `id` · `titulo` (ej. "Manejo Manual de Cargas") · `descripcion` · `video_youtube_id`
    (no listado) · `precio` · `quiz` (preguntas/respuestas correctas) · `capacitador`
    (Leandro Schenone, Mat. CPHS 000152 PBA)
- **Inscripcion (capacitación personal y única)**
  - `id` · `curso_id` · `dni_alumno` (FK) · `empresa_id` (opcional) · `cupon_id` (opcional)
    · `estado_pago` (pendiente/pagado) · `fecha_inscripcion` · `modalidad`
    (virtual_asincronica / presencial) · `acceso_habilitado` (bool)
  - **Regla de negocio:** una inscripción pagada corresponde a **un solo DNI**. No se puede
    "comprar uno y que lo haga otro".
- **Cupon (código de uso único para acceso corporativo)**
  - `id` · `curso_id` · `empresa` (opcional, solo referencia) · `codigo` (único,
    ej. `ERGO-AB12CD`) · `usado` (boolean) · `fecha_uso` (datetime nullable) ·
    `dni_asignado` (varchar nullable)
  - **Reglas:**
    - Un código **solo puede usarse una vez**.
    - Al usarse, queda asociado a un **DNI** (`dni_asignado`).
    - Genera una **Inscripcion con `estado_pago = aprobado`** (pagada) para ese DNI/curso.
  - La empresa compra N códigos fuera del sistema; cada uno habilita a un DNI distinto.
  - **No** es un sistema de empresas: la plataforma solo conoce código → DNI → inscripción.
- **Pago**
  - `id` · `inscripcion_id` · `medio` (mercadopago / transferencia) · `monto` ·
    `estado` (pendiente/aprobado) · `referencia_mp` o `comprobante_transferencia`
- **IntentoQuiz**
  - `id` · `inscripcion_id` · `fecha` · `respuestas` · `aprobado` (bool, umbral de nota)
- **Constancia / Certificado**
  - `id` · `inscripcion_id` · `fecha_emision` · `tem tica` (del curso) ·
    `capacitador` (con matrícula) · `modalidad` · `hash` (integridad) ·
    `timestamp_rfc3161` · `qr_url` · `pdf_url` · `firmante` (Leandro Schenone)
  - Contiene **todos los campos de ley** de la disposición SRT (ver doc 05).
- **CapacitacionPresencial**
  - `id` · `curso_id` · `fecha` · `capacitador` · `lista_asistentes` (DNIs + nombres)
    · `observaciones` · `constancia_id` (genera la misma Constancia Digital)
  - Permite registrar presenciales aunque hoy no se usen.

## Regla clave de unicidad
> Cada capacitación es **personal y única**: una inscripción pagada = un DNI = un curso =
> un certificado propio. Esto refuerza la "identificación y autenticidad" que exige la norma.
