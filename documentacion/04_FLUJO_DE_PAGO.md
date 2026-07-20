# 04 — Flujo de Pago

El acceso al curso es **solo después de abonar**. Dos medios, sin costo fijo mensual.

## Medio 1: Mercado Pago (Checkout Pro)
- Sin suscripción mensual: Mercado Pago cobra **comisión por venta** (aprox. 6–12% según
  volumen y medio de pago). $0 fijo.
- Flujo: alumno elige curso → se crea `Inscripcion` en estado `pendiente` → redirección al
  Checkout Pro → webhook de MP actualiza `Pago` a `aprobado` → se habilita `acceso_habilitado`.
- Soporta tarjeta, transferencia (Pago Fácil/Rapipago), saldo MP.

## Medio 2: Transferencia bancaria (manual)
- El alumno elige "Transferencia", la plataforma muestra los datos bancarios de ERGOLAV y
  un campo para subir el comprobante.
- `Pago` queda en `pendiente` hasta que el **admin ERGOLAV** confirma en el panel interno
  (revisa comprobante y marca `aprobado` → habilita acceso).
- Útil para empresas y para quien no usa MP.

## Cupones para empresas
- La empresa compra un lote (`Cupon` con `cantidad` N para un `curso_id`).
- Cada cupón se **asigna a un DNI** distinto → genera una `Inscripcion` pagada para esa
  persona. Así la capacitación sigue siendo **personal y única** aunque la pague la empresa.

## Estados
```
pendiente ──(MP aprobado / admin confirma)──► aprobado ──► acceso_habilitado = true
```
Hasta que `acceso_habilitado = true`, el alumno **no** ve el video ni puede rendir.
