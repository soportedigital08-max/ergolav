# 10 — Presupuesto y Tiempos

Proyecto **ERGOLAV — Plataforma de Cursos y Constancia Digital (SRT)**.
Presupuesto orientativo para presentar al cliente. Los valores en **AR$** salvo donde se
indique USD. Las tarifas de mercado y comisiones son referencias conocidas del ecosistema
AR (no cotizaciones en vivo). Completar los campos `<TU_...>` con tus números reales.

---

## A. Alcance incluido en el MVP
- Catálogo de 6 cursos (Manejo de Cargas, Riesgo Eléctrico, EPP, Manejo Defensivo,
  Ergonomía, Pausas Activas).
- Alta simple por **DNI + nombre + empresa** (mobile-first / responsive).
- **Pago:** Mercado Pago (Checkout Pro) + transferencia manual confirmada por admin.
- Acceso gated al video (YouTube no listado) tras pago.
- Quiz + aprobación (quizzes ya existentes, pasados a BD).
- **Constancia Digital:** PDF + firma (Nivel A: imagen + hash + timestamp + QR). Nivel B
  (firma PKI `.pfx`) al tener el certificado ARSAT.
- **Panel interno ERGOLAV:** altas asistidas, carga presencial, confirmar pagos.
- **Endpoint público de verificación** (QR para A.R.T. / empleador).
- Cupones para empresas (N cupones → N DNIs → N certificados personales).

---

## B. Tiempos estimados (1 dev)
| Fase | Contenido | Días hábiles |
|---|---|---|
| 0 | Setup: repo, Supabase, MP sandbox, quizzes a BD | 3–5 |
| 1 | MVP end-to-end (1 curso piloto + flujo completo) | 15–20 |
| 2 | Presencial + cupones empresas | 8–10 |
| 3 | Firma PKI real (cuando Leandro tenga el `.pfx`) | 3–5 |

- **MVP en producción (Fase 0+1):** ~4 a 6 semanas.
- **Todo (Fase 0+1+2+3):** ~6 a 8 semanas.

---

## C. Honorarios de desarrollo (completar)
> Referencia de mercado AR 2026 (freelance dev web): Junior USD 8–15/h · Semi USD 15–30/h
> · Senior/especializado (Next.js + pagos + firma + norma) USD 30–60/h · Agencia USD 50–100/h.

| Concepto | Horas est. | Tarifa `<TU_USD_H>` | Subtotal USD |
|---|---|---|---|
| Fase 0 (setup) | 20–35 | | |
| Fase 1 (MVP) | 110–150 | | |
| Fase 2 (empresas/presencial) | 50–70 | | |
| Fase 3 (firma PKI) | 20–30 | | |
| **Total horas** | **200–285** | | **<TOTAL_USD>** |

**Opciones de cobro (elegir una para presentar):**
1. **Por horas:** `<TU_USD_H>` USD/h × horas reales.
2. **Precio cerrado por fases:** Fase 0+1 = `<X_USD>` · Fase 2+3 = `<Y_USD>`.
3. **Honorarios + costos del cliente:** tu dev + los costos operativos (ver sección D).

> 💡 Si sos reseller wnPower y te habilitan Node.js, el hosting mensual es $0 → el único
> costo fijo recurrente del cliente sería el dominio (anual) y comisiones de MP por venta.

---

## D. Costos operativos (los paga el CLIENTE, no tu dev)
| Ítem | Costo | Quién lo paga | Nota |
|---|---|---|---|
| **Dominio ergolav.com.ar** | $8.500 (NIC AR) | Cliente | Costo base |
| **Gestión de dominio (markup ×3)** | $25.500 total | Cliente | Incluye compra + DNS + soporte |
| **Hosting** | $0 si wnPower habilita Node, o Cloudflare Pages (gratis, comercial OK), o Vercel Pro US$20/mo | Cliente | Ver sección E |
| **Base de datos (Supabase/Neon)** | Free → ~US$25/mo si escala | Cliente | Arranca gratis |
| **Mercado Pago** | Comisión **~6% a ~12% por venta** (sin mensualidad) | Cliente | Costo por transacción, no tuyo |
| **Certificado digital ARSAT** | Tasa única (consultar en portal) | Cliente | Firma personal de Leandro (Nivel B) |
| **Dominio (anual)** | ~$8.500/año al renovar | Cliente | |

---

## E. Decisión de hosting (depende de wnPower)
- ✅ **Si wnPower habilita Node.js (reseller I):** hostear ahí → **$0 mensual**.
- ✅ **Fallback inmediato:** **Cloudflare Pages** (gratis, **permite uso comercial**) +
  dominio ergolav.com.ar apuntado por DNS. Mercado Pago funciona igual (es tu código).
- ⚠️ **Vercel Hobby:** SÍ integra MP técnicamente, PERO **prohíbe uso comercial** en sus
  términos → no válido para producción al cobrar cursos. **Vercel Pro** (US$20/mo) es la
  opción si se quiere la conveniencia de Vercel.

---

## F. Resumen para el cliente (borrador)
> "Plataforma online simple (mobile-first) donde el alumno paga, ve el curso y recibe una
> **Constancia Digital con respaldo SRT** (válida ante empleadores y A.R.T., verificable
> por QR). Incluye modo presencial y cupones para empresas.
> **Inversión:** desarrollo `<TOTAL_USD>` + costos operativos (dominio $25.500 gestionado,
> hosting según opción, comisión MP ~6–12% por venta, certificado ARSAT aparte).
> **Tiempo:** MVP en 4–6 semanas."
