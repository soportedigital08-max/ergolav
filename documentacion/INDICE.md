# 📚 Documentación del Proyecto ERGOLAV — Plataforma de Cursos y Constancia Digital

Proyecto de **Leandro Esquenone / ERGOLAV** (Ergonomía, Higiene y Seguridad).
Objetivo: pasar de cursos por WhatsApp / presenciales a una **plataforma online simple**
que emita **Constancias Digitales de Capacitación** con respaldo regulatorio
(**Superintendencia de Riesgos del Trabajo — SRT**, Disposición DI-2022-129935649).

---

## Índice de documentos

| # | Documento | Qué explica |
|---|---|---|
| 01 | [Alcance y Objetivos](01_ALCANCE_Y_OBJETIVOS.md) | Qué construimos, principios, requisitos del cliente, fuera de alcance |
| 02 | [Arquitectura del Sistema](02_ARQUITECTURA_SISTEMA.md) | Diagrama de componentes y roles (alumno, empresa, admin, auditor) |
| 03 | [Modelo de Datos](03_MODELO_DE_DATOS.md) | Entidades y regla de "capacitación personal y única" |
| 04 | [Flujo de Pago](04_FLUJO_DE_PAGO.md) | Mercado Pago + transferencia, cupones empresas |
| 05 | [Flujo de Certificación](05_FLUJO_DE_CERTIFICACION.md) | Cómo se genera la Constancia Digital (campos de ley, firma, hash, QR) |
| 06 | [Identidad y Norma SRT](06_IDENTIDAD_Y_NORMA_SRT.md) | Qué exige la ley, qué es opcional (SID/huella/facial) y por qué el DNI alcanza |
| 07 | [Preguntas y Guía para el Cliente](07_PREGUNTAS_Y_GUIA_CLIENTE.md) | **Qué preguntarle a Leandro sobre la firma digital real y cómo guiarlo a conseguirla** |
| 08 | [Stack Tecnológico](08_STACK_TECNOLOGICO.md) | Tecnologías gratuitas hoy y opciones de escalado económico |
| 09 | [Roadmap](09_ROADMAP.md) | Fases de construcción del MVP en adelante |

---

## Estado actual (inventario de lo recibido)
- **4 Google Forms** de cursos virtuales: Manejo Manual de Cargas, Manejo Defensivo, Riesgo Eléctrico, Uso y Cuidado de EPP.
- **2 cursos en planillas xlsx** (con quizzes): Ergonomía en Oficina, Pausas Activas.
- **7 videos** de capacitación (.mov/.mp4, 533 MB) en la carpeta `VIDEOS`.
- **Firma manuscrita** de Leandro Schenone (Lic. en Higiene y Seguridad, Mat. CPHS 000152 PBA).
- **Normativa SRT** (`disp2.pdf`): estándares de Constancia Digital de Capacitación.

⚠️ Los Google Forms **no cumplen** ni el negocio (pago, acceso, certificado) ni la norma.
Por eso se construye la plataforma propia.
