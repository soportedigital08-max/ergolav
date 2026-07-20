import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { getSigner } from "./image-signer";
import { randomUUID } from "crypto";

export interface CertData {
  alumnoNombre: string;
  alumnoDni: string;
  empresa?: string;
  curso: string;
  modalidad: "virtual_asincronica" | "presencial";
  capacitador: string; // "Leandro Schenone"
  matricula: string; // "Mat. CPHS 000152 PBA"
  fechaEmision: string; // ISO
}

/**
 * String canónico determinístico — base del hash y de la verificación.
 * Orden fijo para que el hash sea reproducible.
 */
function canonical(d: CertData): string {
  return [
    d.alumnoDni,
    d.alumnoNombre,
    d.curso,
    d.modalidad,
    d.capacitador,
    d.matricula,
    d.fechaEmision,
  ].join("|");
}

export interface GeneratedCert {
  id: string;
  hash: string;
  pdfBuffer: Buffer;
  verifyUrl: string;
}

/**
 * Genera la Constancia Digital (Nivel A):
 *  - campos de ley (fecha, temática, capacitador, matrícula, alumno, modalidad)
 *  - firma IMAGEN escaneada (no PKI)
 *  - hash SHA-256 (verificación interna + QR)
 *  - código QR -> endpoint de verificación
 */
export async function generateCertificate(d: CertData): Promise<GeneratedCert> {
  const id = randomUUID();
  const signer = getSigner();
  const canon = canonical(d);
  const signed = await signer.sign({ canonical: canon, pdfPath: "", meta: { ...d, fechaEmision: d.fechaEmision } });

  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ergolav.com.ar";
  const verifyUrl = `${site}/verificar?id=${id}`;

  const qrDataUrl: string = await QRCode.toDataURL(verifyUrl, { margin: 1, width: 220 });
  const qrBuffer = Buffer.from(qrDataUrl.split(",")[1], "base64");

  const doc = new PDFDocument({ size: "A4", margin: 56 });
  const chunks: Buffer[] = [];
  doc.on("data", (c: Buffer) => chunks.push(c));

  const sigPath = process.env.SIGNATURE_IMAGE_PATH;
  const fecha = new Date(d.fechaEmision).toLocaleDateString("es-AR");

  doc.fontSize(18).text("CONSTANCIA DIGITAL DE CAPACITACIÓN", { align: "center" });
  doc.moveDown(0.5).fontSize(10).fillColor("#d11f2a").text("ERGOLAV · Ergonomía, Higiene y Seguridad", { align: "center" });
  doc.fillColor("#000").moveDown(1);

  const line = (label: string, value: string) => {
    doc.fontSize(11).text(label, { continued: true }).fontSize(11).text(`  ${value}`);
  };
  line("Temática / Curso:", d.curso);
  line("Capacitador:", `${d.capacitador} — ${d.matricula}`);
  line("Alumno:", `${d.alumnoNombre} (DNI ${d.alumnoDni})`);
  if (d.empresa) line("Empresa:", d.empresa);
  line("Modalidad:", d.modalidad === "presencial" ? "Presencial" : "Virtual asincrónica");
  line("Fecha de emisión:", fecha);
  doc.moveDown(1);

  doc.fontSize(9).fillColor("#555")
    .text("Constancia generada bajo estándares SRT (Disposición DI-2022-129935649). Verificable por código QR.", { align: "center" });

  // Firma imagen escaneada (si existe el archivo)
  try {
    if (sigPath) doc.image(sigPath, 56, doc.y + 6, { width: 150 });
  } catch { /* firma opcional en MVP */ }

  doc.image(qrBuffer, 400, doc.y - 40, { width: 110 });
  doc.fontSize(7).text(`Hash: ${signed.hash.slice(0, 32)}…`, 400, doc.y + 74, { width: 120 });

  doc.end();
  await new Promise<void>((res) => doc.on("end", () => res()));
  const pdfBuffer = Buffer.concat(chunks);

  return { id, hash: signed.hash, pdfBuffer, verifyUrl };
}
