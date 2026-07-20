import { randomUUID } from "crypto";
import type { CertData, GeneratedCert } from "./generate";

/**
 * STUB de persistencia. En MVP real se reemplaza por Supabase/Postgres.
 * La interfaz queda estable: el resto del sistema no cambia.
 *
 * Tabla esperada (ver doc 03_MODELO_DE_DATOS.md):
 *   constancias(id uuid PK, inscripcion_id, hash, verify_id, pdf_url, fecha)
 */
interface Stored extends GeneratedCert { data: CertData; }

const mem = new Map<string, Stored>();

export async function storeCertificate(data: CertData, gen: GeneratedCert): Promise<void> {
  mem.set(gen.id, { ...gen, data });
  // TODO MVP+: INSERT en DB. El hash debe guardarse para verificación.
}

export async function getCertificate(id: string): Promise<Stored | null> {
  return mem.get(id) ?? null;
}
