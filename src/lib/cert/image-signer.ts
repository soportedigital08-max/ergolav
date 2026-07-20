import { createHash } from "crypto";
import type { CertificateSigner, SignerInput, SignerOutput } from "./signer";

/**
 * Nivel A (MVP): firma por IMAGEN escaneada + hash SHA-256.
 * No usa certificado .pfx. El hash es la base de la verificación interna y
 * del QR. Cumple el "mecanismo de autenticidad" de la norma SRT a nivel MVP.
 */
export class ImageSigner implements CertificateSigner {
  readonly strategy = "image" as const;

  async sign(input: SignerInput): Promise<SignerOutput> {
    const hash = createHash("sha256").update(input.canonical, "utf8").digest("hex");
    return {
      hash,
      strategy: "image",
      timestampToken: null,
    };
  }
}

/**
 * Nivel B (futuro, NO implementado aún): firma criptográfica PKI con .pfx.
 * Se deja el esqueleto para que el día que el cliente tenga el certificado
 * ARSAT, se implemente sin refactor. Hoy lanza si se selecciona por error.
 */
export class Pkcs12Signer implements CertificateSigner {
  readonly strategy = "pkcs12" as const;

  constructor(private readonly pfxPath: string, private readonly password: string) {}

  async sign(_input: SignerInput): Promise<SignerOutput> {
    throw new Error(
      "Pkcs12Signer no implementado en MVP. Implementar lectura de .pfx + firma del PDF + RFC3161."
    );
  }
}

export function getSigner(): CertificateSigner {
  const strategy = process.env.SIGNER_STRATEGY ?? "image";
  if (strategy === "pkcs12") {
    const pfx = process.env.PFX_PATH;
    const pwd = process.env.PFX_PASSWORD;
    if (!pfx || !pwd) {
      throw new Error("SIGNER_STRATEGY=pkcs12 requiere PFX_PATH y PFX_PASSWORD");
    }
    return new Pkcs12Signer(pfx, pwd);
  }
  return new ImageSigner();
}
