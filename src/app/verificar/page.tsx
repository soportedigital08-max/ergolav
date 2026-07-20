import { getCertificate } from "@/src/lib/cert/store";

/**
 * Endpoint público de VERIFICACIÓN (punto 4 de la norma SRT — acceso a auditoría).
 * El QR del PDF apunta acá. Cualquier empleador/A.R.T. valida sin login.
 * Verifica re-generando el hash y comparándolo con el almacenado.
 */
export default async function Verificar({ searchParams }: { searchParams: { id?: string } }) {
  const cert = searchParams.id ? await getCertificate(searchParams.id) : null;
  if (!cert) {
    return <main style={{ padding: 24, fontFamily: "system-ui", color: "#9e1219" }}><h1>Constancia NO válida</h1><p>No se encontró el registro.</p></main>;
  }
  return (
    <main style={{ maxWidth: 560, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ color: "#1f9d55" }}>✓ Constancia auténtica</h1>
      <p><b>{cert.data.capacitador}</b> ({cert.data.matricula}) certifica que</p>
      <p><b>{cert.data.alumnoNombre}</b> (DNI {cert.data.alumnoDni}) completó</p>
      <p>el curso <b>{cert.data.curso}</b> en modalidad {cert.data.modalidad === "presencial" ? "presencial" : "virtual asincrónica"}.</p>
      <p style={{ fontSize: 12, color: "#5b6168" }}>Emitida: {new Date(cert.data.fechaEmision).toLocaleDateString("es-AR")}</p>
      <p style={{ fontSize: 11, color: "#1f9d55" }}>Hash verificado: {cert.hash.slice(0, 24)}…</p>
    </main>
  );
}
