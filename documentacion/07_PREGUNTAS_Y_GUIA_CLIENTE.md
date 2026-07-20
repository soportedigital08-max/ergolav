# 07 — Preguntas y Guía para el Cliente (Leandro)

Este documento es para **vos (Ariel) hablando con Leandro**. El cliente te envió la
**firma manuscrita** (imagen). Para subir al nivel de firma criptográfica real (el "Nivel B"
del doc 05) necesitamos saber si tiene el **certificado digital real**. Acá está cómo
preguntarle y cómo guiarlo si no sabe qué es.

---

## ❓ Pregunta exacta para Leandro
> "Leandro, la firma que me pasaste la uso en el diseño. Pero para que el certificado tenga
> **validez criptográfica real** (que se pueda verificar digitalmente y no solo verse la
> imagen), necesito el **certificado digital de tu título profesional** (el archivo que te
> dio la autoridad de certificación, suele ser un `.pfx` o `.p12`, a veces te lo envían por
> mail o lo descargás de la página del organismo). ¿Lo tenés? ¿Podés enviármelo?"

---

## 🤔 Si te dice "no sé qué es eso" / "nunca lo vi"
No es un error suyo. Explicale así, en palabras simples:

> "A ver si te ayudo a ubicarlo. Cuando uno saca la **matrícula profesional** (vos sos
> Lic. en Higiene y Seguridad, Mat. CPHS 000152 PBA), el organismo que te habilita suele
> dar también una **firma digital**: es como un 'DNI electrónico' de tu firma, un archivo
> que se instala en la PC y sirve para firmar documentos con validez legal.
> Búscalo de estas formas, no te compliques:"

### Dónde buscarlo (guía paso a paso para él)
1. **En su correo:** buscar mails con palabras `"certificado digital"`, `"firma digital"`,
   `" .pfx"`, `" .p12"`, `"ARSAT"`, `"AC Camerfirma"`, `"certificado de matrícula"`.
2. **En su PC:** buscar archivos con extensión **`.pfx`** o **`.p12`** (a veces dentro de
   una carpeta "Firma Digital" o "Certificados"). También puede estar en el navegador
   (Chrome/Edge → Configuración → Privacidad y seguridad → Administrar certificados).
3. **En el organismo emisor:** entrar al sitio donde tramitó la matrícula/colegio
   profesional y ver si allí se descarga el certificado digital (muchos lo dan al habilitar
   la matrícula).
4. **Si no lo encuentra:** no pasa nada. Seguimos con el **Nivel A** (firma imagen + hash +
   timestamp + QR), que ya cumple la norma. Y cuando quiera subir a firma real, él (o su
   contador/gestor) lo tramita.

---

## 🧭 Cómo conseguir el certificado digital real (ARSAT)
> ✅ **Decisión tomada:** el cliente (Leandro) ya se comprometió a adquirir la certificación
> digital de ARSAT. Abajo van los pasos exactos para que la gestione. Mientras llega, el
> MVP usa Nivel A (firma imagen + hash + timestamp + QR), que ya cumple la norma.

### Link oficial (ARSAT — Sucursal Virtual)
> **https://sso-sucursalvirtual.arsat.com.ar/login**
>
> Es el portal oficial de ARSAT (Autoridad de Certificación Raíz de Argentina). Ahí se
> solicita el **certificado digital de persona física** (firma digital). No es un link de
> descarga directa: primero hay que crear/ingresar a la Sucursal Virtual y tramitarlo.

### Registro detallado paso a paso (para Leandro)
1. **Ir al portal:** https://sso-sucursalvirtual.arsat.com.ar/login
2. **Crear cuenta (primer acceso):** click en "Registrarse" / "Crear usuario". Pide CUIL/DNI,
   email y teléfono. Completar y **validar el correo** (llega un mail de confirmación).
3. **Iniciar sesión** con usuario y clave.
4. **Solicitar el certificado:** ir a **Certificados → Solicitar Certificado → Persona
   Física**. Completar datos personales y de contacto.
5. **Elegir modalidad de validación de identidad:**
   - **Presencial:** turno en un **Centro de Registro ARSAT** (llevar DNI original).
   - **Remota / videoidentificación:** si ARSAT la habilita en ese momento, se hace por
     video desde la web (más cómodo).
6. **Abonar la tasa de emisión** que indica el portal (ARSAT cobra una tasa; consultar el
   valor actual en pantalla).
7. **Esperar la emisión** (ARSAT avisa por mail cuando está listo).
8. **Descargar el certificado:** desde la Sucursal Virtual, con la herramienta **AutoFirma**
   (ARSAT la provee) o descarga web, se obtiene el archivo **`.pfx`/`.p12`**. Le van a
   pedir definir una **contraseña** para ese archivo.
9. **Enviarnos:** el archivo `.pfx`/`.p12` **+ esa contraseña**. Se usan solo en el backend
   para firmar los PDF criptográficamente (Nivel B). **Nunca se exponen al alumno**.

> 📌 Los nombres exactos de botones/secciones pueden cambiar en el portal; seguir las
> instrucciones en pantalla. Si ARSAT le resulta complicado, su **Colegio Profesional de
> Higiene y Seguridad de PBA** también puede habilitar/derivar la firma digital.
- **Emisor alternativo:** su **Colegio Profesional de Higiene y Seguridad de PBA** también
  puede habilitar/derivar la firma digital; si ARSAT le complica, probar por el colegio.
- **Costo:** suele ser bajo (orden de unos pocos miles de $ / pocos dólares por año, según
  entidad). Consultar valor exacto al tramitar.

> 💡 Mientras tanto el MVP usa Nivel A (firma imagen + hash + timestamp + QR). El `.pfx` +
> su contraseña se usan solo en el backend para firmar y **nunca** se exponen al alumno.

> 💡 **Nota para vos:** mientras tanto, el MVP funciona con Nivel A. El archivo `.pfx` +
> su contraseña se usan solo en el backend para firmar; **nunca** se exponen al cliente
> final. Lo pedís en la fase de implementación.

---

## Otras preguntas útiles para Leandro (las podés ir haciendo)
- ¿La capacitación la abona siempre la persona, la empresa, o ambas? (define UI de cupones)
- ¿Querés que el certificado diga "virtual asincrónico" o también algún curso 100% presencial?
- ¿Tenés los videos en YouTube ya subidos (no listado) o los subimos nosotros?
- ¿Cuál es la cuenta de Mercado Pago y los datos bancarios para transferencia?
