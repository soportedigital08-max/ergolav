/**
 * Seguridad BÁSICA (MVP).
 * - Sesión por cookie firmada (JWT simbólico en stub). En producción: iron-session /
 *   jose con secreto fuerte. El punto es VALIDAR EN BACKEND, no solo en UI.
 * - Acceso a curso/pago protegido por middleware + chequeo de inscripción pagada.
 *
 * NO es auth de terceros; es suficiente para MVP con DNI+Nombre (ver doc 06).
 */

export interface SessionUser { dni: string; nombre: string; empresa?: string; }

// STUB sesión — reemplazar por cookies firmadas reales.
const SESSIONS = new Map<string, SessionUser>();
const TOKENS = new Map<string, string>(); // token -> dni

export function createSession(u: SessionUser): string {
  const token = Buffer.from(`${u.dni}:${Date.now()}`).toString("base64");
  SESSIONS.set(token, u);
  return token;
}
export function getUser(token: string | undefined): SessionUser | null {
  if (!token) return null;
  return SESSIONS.get(token) ?? null;
}
export function destroySession(token: string) { SESSIONS.delete(token); }

/**
 * Inscripciones en memoria. En producción: tabla inscripciones con estado_pago.
 * Clave: dni+curso. Garantiza "capacitación personal y única" (doc 03).
 */
interface Inscripcion { dni: string; cursoId: string; pagado: boolean; aprobado: boolean; }
const INSCRIPCIONES = new Map<string, Inscripcion>();
const key = (dni: string, cursoId: string) => `${dni}:${cursoId}`;

export function setPaid(dni: string, cursoId: string) {
  INSCRIPCIONES.set(key(dni, cursoId), { dni, cursoId, pagado: true, aprobado: false });
}
export function isPaid(dni: string, cursoId: string): boolean {
  return INSCRIPCIONES.get(key(dni, cursoId))?.pagado ?? false;
}
export function markApproved(dni: string, cursoId: string) {
  const rec = INSCRIPCIONES.get(key(dni, cursoId));
  if (rec) rec.aprobado = true;
}
export function isApproved(dni: string, cursoId: string): boolean {
  return INSCRIPCIONES.get(key(dni, cursoId))?.aprobado ?? false;
}
