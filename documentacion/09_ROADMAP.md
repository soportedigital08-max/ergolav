# 09 — Roadmap

Construcción por fases. El MVP entrega valor completo (pago → curso → certificado con
respaldo SRT). Las fases posteriores añaden robustez y crecimiento.

## Fase 0 — Preparación (1 semana)
- [ ] Crear repositorio del proyecto y carpeta `documentacion/`.
- [ ] Definir stack (doc 08) y aprovisionar cuentas gratuitas (Supabase, MP sandbox,
      YouTube canal, hosting).
- [ ] Relevar con Leandro: certificado digital (doc 07), datos bancarios/MP, videos.
- [ ] Pasar los quizzes de Google Forms/xlsx a formato estructurado (JSON en BD).

## Fase 1 — MVP (3–4 semanas)
- [ ] **Catálogo de cursos** a partir de los existentes (Manejo de Cargas, Manejo Defensivo,
      Riesgo Eléctrico, Uso de EPP, Ergonomía, Pausas Activas).
- [ ] **Alta simple** por DNI + nombre + empresa (sin fricción).
- [ ] **Pago:** Mercado Pago + transferencia manual confirmada por admin.
- [ ] **Acceso gated** al video (YouTube no listado) tras pago.
- [ ] **Quiz** al final + umbral de aprobación.
- [ ] **Generación de Constancia Digital** (PDF + firma imagen Nivel A + hash + timestamp +
      QR) con campos de ley.
- [ ] **Panel interno ERGOLAV:** altas asistidas, confirmar pagos, ver constancias.
- [ ] **Endpoint público de verificación** (QR).
- [ ] Prueba end-to-end con un curso piloto.

## Fase 2 — Presencial + Empresas (2 semanas)
- [ ] Módulo **CapacitacionPresencial** (carga manual: fecha, temática, lista, capacitador).
- [ ] **Cupones empresas** (N cupones → N DNIs → N certificados personales).
- [ ] Vista de empresa: comprar lote, asignar a DNIs, descargar certificados del personal.

## Fase 3 — Firma real + Robustez (2 semanas, opcional según doc 07)
- [ ] Si Leandro tiene `.pfx`/`.p12`: **firma criptográfica PKI** (Nivel B) del PDF.
- [ ] Respaldo automático y logs de auditoría para SRT/A.R.T.
- [ ] Mejoras de UX para baja carga cognitiva (onboarding guiado, ayuda contextual).

## Fase 4 — Crecimiento (a futuro)
- [ ] Auto-hospedaje de videos con URL firmada (seguridad total).
- [ ] Métricas / dashboard para ERGOLAV.
- [ ] Integraciones opcionales (SID/huella/facial) solo si el cliente lo requiere y hay
      viabilidad técnica/legal.

## Criterio de "listo"
El proyecto está listo para producción cuando un usuario real puede: pagar → ver video →
rendir → descargar una Constancia Digital que cualquier empleador/A.R.T. valida escaneando
su QR, cumpliendo los campos de la Disposición SRT.
