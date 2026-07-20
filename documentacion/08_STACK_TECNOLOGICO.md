# 08 — Stack Tecnológico

Criterio: **empezar todo gratuito**, y si algo requiere pago, la opción más económica con
camino de escalado. El cliente ya usa Vercel.

## Capa por capa
| Capa | Gratis ahora (MVP) | Escalado económico |
|---|---|---|
| **Frontend + Backend (Next.js)** | Vercel Hobby (solo dev) o **Cloudflare Pages** (prod, permite comercial, gratis) | Vercel Pro ~US$20/mes |
| **Base de datos (Postgres)** | **Neon** o **Supabase** free (≈0.5 GB + backup) | Supabase Pro ~US$25/mo o Neon Scale |
| **Generación de PDF + QR** | Librería en el server (ej. `pdf-lib` / `pdfkit` + `qrcode`) | igual |
| **Almacenamiento (certificados)** | Supabase Storage / Cloudflare R2 (mínimo) | R2 ~US$0.015/GB |
| **Pagos** | **Mercado Pago** Checkout Pro (comisión por venta, $0 fijo) + transferencia manual | igual |
| **Videos** | **YouTube "no listado"** embebido solo en pantalla autenticada | auto-hospedar en R2/S3 con URL firmada si se quiere seguridad total |
| **Firma / Timestamp** | Sello de tiempo RFC 3161 gratuito (ej. FreeTSA) + hash SHA-256 | TSA de pago si se necesita garantía legal mayor |

## Nota sobre Vercel
- La cuenta **Hobby (gratis) prohíbe uso comercial/producción** en sus términos. Como
  ERGOLAV cobra, la opción correcta para producción es **Vercel Pro (US$20/mo)** o usar
  **Cloudflare Pages** (gratis y sí permite comercial) para el MVP.
- Para arrancar y validar, se puede usar Hobby y luego migrar a Pro antes del lanzamiento.

## Seguridad de videos (aclaración)
YouTube **no** permite control de acceso por usuario. La solución práctica y gratuita:
videos **"no listados"** embebidos **solo** dentro del reproductor del curso, que se muestra
**únicamente** al alumno ya pagado/logueado. El link queda oculto pero no es a prueba de
balas (alguien con el link podría verlo). Si más adelante se requiere **seguridad total**, se
auto-alojan los videos y se sirven con **URL firmada** (R2/S3) solo a usuarios autenticados.
Para MVP, YouTube no-listado + gating en la app es lo sensato y $0.

## Recomendación de partida
- **Next.js (App Router) + Supabase free (Postgres+Storage) + Mercado Pago + YouTube no
  listado + PDF/QR en server + FreeTSA.**
- Hosting: Cloudflare Pages (gratis, comercial) hasta que el volumen justifique Vercel Pro.
