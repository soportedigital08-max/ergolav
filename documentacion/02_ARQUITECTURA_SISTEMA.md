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
- **Cupones (códigos de uso único):** el admin genera códigos (ej. `ERGO-AB12CD`)
  que habilitan una inscripción pagada a un curso. Una empresa los compra fuera del
  sistema; cada código = 1 DNI = 1 inscripción. **No** es un dashboard corporativo:
  es un cupón simple validado en el registro.
- **Endpoint público de verificación:** el QR del certificado apunta acá; cualquier
  empleador/A.R.T. valida autenticidad sin login.

## Flujo de acceso: pago O cupón válido
El acceso a un curso se habilita si se cumple **cualquiera** de:
- `estado_pago = aprobado` (Mercado Pago / transferencia confirmada), O
- `cupon válido ya usado` asociado al DNI (inscripción creada como pagada).

```
REGISTRO (login)
  ├─ DNI + Nombre + Empresa
  └─ Código de acceso (opcional)
         │
         ▼  (si hay código)
   validarCupon(codigo):
     · existe?  ─no─► error
     · usado?   ─sí─► error
         │ (válido)
         ▼
     marcar usado + asignar dni + crear Inscripcion(pagada=true)
         │
         ▼
   ACCESO al curso (misma regla que pago)
```

## Relación entre entidades (cupón)
```
Cupon (código único, 1 uso)
   │  al usarse:
   ├─ usado = true
   ├─ dni_asignado = <DNI del usuario>
   └─ crea → Inscripcion(curso_id, dni, estado_pago=pagado)
```
El cupón **no** crea una "empresa" en el sistema; la empresa solo compra los códigos
fuera de la plataforma. La plataforma solo conoce: código → DNI → inscripción pagada.

## Admin simple (sin dashboard corporativo)
- Generar N códigos (formato `ERGO-XXXXXX`) para un curso.
- Listar códigos: usados / no usados (y a qué DNI).
- Confirmar transferencias y cargar presenciales (ya en el MVP base).

## Roles
| Rol | Puede |
|---|---|
| **Alumno / Persona** | Comprar, hacer el curso, descargar su certificado, verificar constancias. |
| **Empresa** | Comprar cupones, asignarlos a DNIs propios, ver/descargar certificados de su personal. |
| **Admin ERGOLAV** | Altas asistidas, carga presencial, confirmar pagos, firmar, panel de constancias. |
| **Auditor (A.R.T. / SRT / Empleador)** | Acceder al almacén / endpoint de verificación para validar constancias (punto 4 de la norma). |
