import { getCourse, grade } from "@/src/lib/courses";
import { createSession, isPaid, markApproved, setPaid } from "@/src/lib/security";
import { generateCertificate } from "@/src/lib/cert/generate";
import { storeCertificate } from "@/src/lib/cert/store";

export default function Pago({ params }: { params: { id: string } }) {
  const course = getCourse(params.id);
  if (!course) return <p style={{ padding: 24 }}>Curso no encontrado.</p>;

  async function pay(formData: FormData) {
    "use server";
    const dni = String(formData.get("dni") ?? "");
    // STUB de pago: en producción redirige a Mercado Pago y confirma vía webhook.
    // Aquí simulamos pago aprobado para el MVP funcional.
    setPaid(dni, course!.id);
    return Response.redirect(`/curso/${course!.id}`);
  }
  return (
    <main style={{ maxWidth: 480, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ color: "#d11f2a" }}>Abonar: {course.titulo}</h1>
      <p>Precio: ${course.precioArs.toLocaleString("es-AR")}</p>
      <p style={{ fontSize: 12, color: "#5b6168" }}>Medios: Mercado Pago o transferencia (se confirma en el panel ERGOLAV).</p>
      <form action={pay} style={{ display: "grid", gap: 10 }}>
        <input name="dni" placeholder="Tu DNI" required style={inp} />
        <button style={{ ...inp, background: "#d11f2a", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Pagar y acceder</button>
      </form>
    </main>
  );
}
const inp: React.CSSProperties = { padding: 11, borderRadius: 9, border: "1px solid #e3e6ea", fontSize: 14 };
