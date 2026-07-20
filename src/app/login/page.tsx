import { createSession } from "@/src/lib/security";

export default function Login({ searchParams }: { searchParams: { curso?: string; redirect?: string } }) {
  async function login(formData: FormData) {
    "use server";
    const nombre = String(formData.get("nombre") ?? "");
    const dni = String(formData.get("dni") ?? "");
    const empresa = String(formData.get("empresa") ?? "");
    const token = createSession({ dni, nombre, empresa: empresa || undefined });
    const dest = (searchParams.curso ? `/pago/${searchParams.curso}` : (searchParams.redirect ?? "/mis-cursos"));
    // En producción: setear cookie httpOnly con el token.
    return Response.redirect(dest);
  }
  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ color: "#d11f2a" }}>Acceder</h1>
      <p style={{ color: "#5b6168", fontSize: 13 }}>Ingreso simple por DNI. Sin claves complejas.</p>
      <form action={login} style={{ display: "grid", gap: 10 }}>
        <input name="nombre" placeholder="Nombre y Apellido" required style={inp} />
        <input name="dni" placeholder="DNI" required style={inp} />
        <input name="empresa" placeholder="Empresa (opcional)" style={inp} />
        <button style={{ ...inp, background: "#d11f2a", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Continuar</button>
      </form>
      <p style={{ fontSize: 11, color: "#5b6168", marginTop: 12 }}>
        ¿No podés registrarte? Escribinos y ERGOLAV te da de alta (vía asistida 24/7).
      </p>
    </main>
  );
}
const inp: React.CSSProperties = { padding: 11, borderRadius: 9, border: "1px solid #e3e6ea", fontSize: 14 };
