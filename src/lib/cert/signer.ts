/**
 * Dominio de firma de certificados — DISEÑO EXTENSIBLE.
 *
 * El MVP usa Nivel A (imagen escaneada + hash + QR). La firma digital real
 * (PKI / .pfx ARSAT) se agrega DESPUES implementando esta misma interfaz,
 * sin tocar el resto del sistema (generación de PDF, rutas, verificación).
 *
 * Para migrar a firma real en el futuro:
 *   1. Crear Pkcs12Signer implementando CertificateSigner.
 *   2. Poner SIGNER_STRATEGY=pkcs12 y PFX_PATH/PFX_PASSWORD en .env.
 *   3. Listo. El PDF, el hash y el QR no cambian.
 */

export interface SignerInput {
  /** Contenido canónico del certificado (string determinístico). */
  canonical: string;
  /** Ruta del PDF ya generado (para firmar el archivo, si aplica). */
  pdfPath: string;
  meta: {
    alumnoNombre: string;
    alumnoDni: string;
    curso: string;
    capacitador: string;
    matricula: string;
    fechaEmision: string; // ISO
  };
}

export interface SignerOutput {
  /** Hash SHA-256 del contenido canónico (siempre presente, base de verificación). */
  hash: string;
  /** Tipo de firma aplicada: 'image' | 'pkcs12'. */
  strategy: "image" | "pkcs12";
  /** Sello de tiempo (RFC3161) si está disponible; null en MVP. */
  timestampToken: string | null;
  /** Metadatos adicionales para el PDF (p.ej. si la firma PKI incrusta un campo). */
  extra?: Record<string, unknown>;
}

export interface CertificateSigner {
  readonly strategy: "image" | "pkcs12";
  sign(input: SignerInput): Promise<SignerOutput>;
}
