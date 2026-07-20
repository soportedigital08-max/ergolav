import { listCourses } from "@/src/lib/courses";

export default function Home() {
  const courses = listCourses();
  return (
    <main style={{ maxWidth: 880, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ color: "#d11f2a" }}>ERGOLAV</h1>
      <p style={{ color: "#5b6168" }}>Ergonomía · Higiene · Seguridad — Cursos online con Constancia Digital (SRT)</p>
      <h2>Catálogo</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {courses.map((c) => (
          <li key={c.id} style={{ border: "1px solid #e3e6ea", borderRadius: 12, padding: 14, marginBottom: 10 }}>
            <strong>{c.titulo}</strong> — ${c.precioArs.toLocaleString("es-AR")}
            <br /><small>{c.descripcion}</small>
            <br />
            <a href={`/login?curso=${c.id}`} style={{ color: "#d11f2a", fontWeight: 700 }}>Inscribirme</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
