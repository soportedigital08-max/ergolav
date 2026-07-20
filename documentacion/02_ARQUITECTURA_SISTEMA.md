# 02 — Arquitectura del Sistema

## Diagrama de componentes

```
                        ┌──────────────────────────────────────┐
   Alumno / Empresa ───►│        PLATAFORMA ERGOLAV (Next.js)   │
   (pago + curso)       │                                      │
                         │  1. Alta (DNI + Nombre + Empresa)    │
                         │  2. Pago (Mercado Pago / Transf.)    │
                         │  3. Acceso a VIDEO (gated, YouTube)  │
                         │  4. Quiz (evaluación)                │
                         │  5. Constancia Digital ──────────────┼──┐  firma/hash/QR
                         └─────────────────┬────────────────────┘  │
                                           │                        │
                         ┌─────────────────▼────────────────────┐  │
   Back-office ERGOLAV   │        PANEL INTERNO                  │  │
   (24/7 + asistida)     │  - Altas manuales (vía asistida)     │  │
                         │  - Carga presencial                   │  │
                         │  - Confirmar transferencias           │  │
                         │  - Firmar certificados                │  │
                         └─────────────────┬────────────────────┘  │
                                           │                        │
                         ┌─────────────────▼────────────────────┐  │
   A.R.T. / SRT /        │  ALMACÉN (Postgres en la nube)        │◄─┘
   Empleador (auditoría) │  + Endpoint de VERIFICACIÓN (QR)      │
                         │    "certificado X auténtico, emitido  │
                         │     por Leandro Schenone, Mat. ...)"   │
                         └────────────────────────────────────────┘
```

## Componentes
- **Frontend (Next.js):** sitio web responsive. Pantallas: catálogo, login/alta simple,
  pago, reproductor de curso (video + quiz), descarga de certificado, panel interno.
- **Backend / API routes (Next.js):** lógica de negocio, control de acceso, generación de
  PDF, firma, hash y QR.
- **Base de datos (Postgres en la nube):** usuarios, cursos, inscripciones, pagos,
  intentos de quiz, constancias. Respaldo automático.
- **Mercado Pago:** Checkout Pro (sin costo fijo mensual, solo comisión por venta) +
  transferencia manual confirmada por admin.
- **YouTube (no listado):** videos embebidos **solo** dentro de la pantalla del curso ya
  pagado/logueado.
- **Servicio de firma + timestamp (TSA):** genera firma (imagen y/o PKI), sellado de
  tiempo RFC 3161 y hash del certificado → integridad y fecha cierta.
- **Endpoint público de verificación:** el QR del certificado apunta acá; cualquier
  empleador/A.R.T. valida autenticidad sin login.

## Roles
| Rol | Puede |
|---|---|
| **Alumno / Persona** | Comprar, hacer el curso, descargar su certificado, verificar constancias. |
| **Empresa** | Comprar cupones, asignarlos a DNIs propios, ver/descargar certificados de su personal. |
| **Admin ERGOLAV** | Altas asistidas, carga presencial, confirmar pagos, firmar, panel de constancias. |
| **Auditor (A.R.T. / SRT / Empleador)** | Acceder al almacén / endpoint de verificación para validar constancias (punto 4 de la norma). |
