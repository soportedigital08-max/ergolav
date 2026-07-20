import { getCertificate } from "@/src/lib/cert/store";

export default async function Certificado({ params }: { params: { id: string } }) {
  const cert = await getCertificate(params.id);
  if (!cert) return <p style={{ padding: 24 }}>Certificado no encontrado.</p>;
  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ color: "#d11f2a" }}>Tu Constancia Digital</h1>
      <p>Curso: <b>{cert.data.curso}</b></p>
      <p>Alumno: <b>{cert.data.alumnoNombre}</b> (DNI {cert.data.alumnoDni})</p>
      <p>Capacitador: <b>{cert.data.capacitador} — {cert.data.matricula}</b></p>
      <p>Fecha: {new Date(cert.data.fechaEmision).toLocaleDateString("es-AR")}</p>
      <p style={{ fontSize: 12, color: "#5b6168" }}>Hash: {cert.hash.slice(0, 32)}…</p>
      <a href={cert.verifyUrl} style={{ color: "#d11f2a", fontWeight: 700 }}>Verificar constancia (QR)</a>
      <p style={{ fontSize: 11, color: "#5b6168", marginTop: 12 }}>
        El PDF se descarga automáticamente en producción. Por ahora es vista previa.
      </p>
    </main>
  );
}
