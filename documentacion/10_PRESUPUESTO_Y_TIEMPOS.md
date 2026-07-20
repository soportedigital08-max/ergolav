# 10 — Presupuesto y Tiempos — ERGOLAV

> Actualizado con los números del proveedor (Soporte Digital).
> Cotización de referencia usada para el cuadro dual: **USD 1 = $1.200 AR** (julio 2026,
> valor ilustrativo — ajustar al cambio real al enviar).

---

## A. Lo que se entrega (Alcance MVP)
Plataforma web **responsive / mobile-first** donde el alumno:
1. Elige curso (catálogo de 6 cursos ya existentes).
2. Abona (Mercado Pago o transferencia) → se habilita el acceso.
3. Ve el video (YouTube no listado, embebido solo tras pago) + responde evaluación.
4. Recibe **Constancia Digital** (PDF + firma + hash + timestamp + QR) con respaldo
   **SRT** (Disposición DI-2022-129935649), verificable por empleador/A.R.T.

Incluye además:
- **Modo presencial** (carga manual de constancias en el mismo módulo).
- **Cupones para empresas** (N cupones → N DNIs → N certificados personales).
- **Panel interno ERGOLAV** (altas asistidas 24/7, confirmar pagos, firmar).
- **Fácil de actualizar:** cursos, videos, quizzes y textos se editan desde el panel
  (no hardcodeado) → agregar contenido futuro no requiere reprogramar.

---

## B. Inversión del cliente — discriminada

### B1. Setup / habilitación (MOVIDA cerrada)
| Ítem | Detalle | AR$ | USD |
|---|---|---:|---:|
| Gestión de dominio **ergolav.com.ar** | Costo NIC $8.500 + markup x3 (compra + DNS + soporte) | **25.500** | 21,25 |
| **Subtotal movida** | | **25.500** | **21,25** |

### B2. Desarrollo de la plataforma (MOVIDA cerrada)
| Ítem | Detalle | AR$ | USD |
|---|---|---:|---:|
| Armado completo MVP | Catálogo + pago + curso + Constancia Digital + panel + verificación QR + responsivo | **Incluido en total** | |
| **Subtotal desarrollo** | (ver Total) | | |

### B3. Hosting (infraestructura del proveedor)
| Ítem | Detalle | AR$ | USD |
|---|---|---:|---:|
| Hosting Node.js (wnPower Reseller I) | Cubierto por la infraestructura del proveedor — **$0 para el cliente en el precio inicial** | **0** | 0 |
| Dominio (anual, al renovar) | ~$8.500/año | 8.500/año | ~7/año |

### B4. Costos operativos del cliente (fuera de la movida)
| Ítem | Detalle | AR$ | USD |
|---|---|---:|---:|
| Mercado Pago | Comisión **~6% a ~12% por venta** (sin mensualidad). Cuenta del cliente. | a cargo del cliente | |
| Certificado digital ARSAT | Tasa única (Leandro lo gestiona). Firma PKI Nivel B. | a cargo del cliente | |
| Base de datos (Supabase/Neon) | Arranca gratis; ~US$25/mo solo si escala mucho | 0 → ~30.000/mo | 0 → 25/mo |

---

## C. TOTALES (lo que el cliente abona al proveedor ahora)
| Concepto | AR$ | USD |
|---|---:|---:|
| Gestión dominio (movida) | 25.500 | 21,25 |
| Armado de plataforma (movida) | **a definir por el proveedor** | |
| **TOTAL INICIAL** | 25.500 + armado | 21,25 + armado |

> ⚠️ El valor del "Armado de plataforma" es una **movida cerrada** que el proveedor
> cotiza aparte (no por hora). Se completa al enviar el presupuesto. El hosting NO suma
> costo mensual en el inicio porque el proveedor ya cuenta con la infraestructura.

---

## D. Mensualidad opcional de mantenimiento (sugerida)
Para que el cliente no se preocupe por actualizaciones, backup y soporte:
| Ítem | AR$ | USD |
|---|---:|---:|
| Mantenimiento + soporte + backups + actualizar cursos/quizzes | **a definir** (sugerido: equivalente a 1–2 hs/mes) | |

---

## E. Notas para futuros clientes (reutilizable)
- Mercado Pago: integrar siempre (cuenta del cliente, comisión por venta a su cargo).
- Hosting: si el cliente no tiene infraestructura, cotizar Vercel Pro (US$20/mo) o
  Cloudflare Pages (gratis, comercial OK).
- Constancia Digital con respaldo SRT: diferenciador de valor, incluirlo en toda
  propuesta de cursos online.
- Facilidad de edición: arquitectura tipo CMS (panel), no hardcodeado.
