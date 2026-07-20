import { getCourse, grade } from "@/src/lib/courses";
import { isPaid, markApproved, getUser } from "@/src/lib/security";
import { generateCertificate } from "@/src/lib/cert/generate";
import { storeCertificate } from "@/src/lib/cert/store";

export default function Curso({ params, searchParams }: { params: { id: string }; searchParams: { dni?: string } }) {
  const course = getCourse(params.id);
  if (!course) return <p style={{ padding: 24 }}>Curso no encontrado.</p>;

  // Seguridad: solo si está logueado Y pagó.
  const dni = searchParams.dni ?? "";
  const paid = isPaid(dni, course.id);
  if (!paid) {
    return <p style={{ padding: 24 }}>Debes abonar el curso para acceder. <a href={`/pago/${course.id}`} style={{ color: "#d11f2a" }}>Pagar</a></p>;
  }

  async function submitQuiz(formData: FormData) {
    "use server";
    const answers: Record<string, string[]> = {};
    for (const q of course!.quiz) {
      const v = formData.getAll(`q_${q.id}`);
      answers[q.id] = Array.isArray(v) ? v.map(String) : [];
    }
    const res = grade(course!.quiz, answers);
    if (!res.aprobado) return Response.redirect(`/curso/${course!.id}?dni=${dni}&result=no`);
    markApproved(dni, course!.id);

    const user = getUser(undefined);
    const gen = await generateCertificate({
      alumnoNombre: user?.nombre ?? "Alumno",
      alumnoDni: dni,
      curso: course!.titulo,
      modalidad: "virtual_asincronica",
      capacitador: "Leandro Schenone",
      matricula: "Mat. CPHS 000152 PBA",
      fechaEmision: new Date().toISOString(),
    });
    await storeCertificate({
      alumnoNombre: user?.nombre ?? "Alumno", alumnoDni: dni, curso: course!.titulo,
      modalidad: "virtual_asincronica", capacitador: "Leandro Schenone", matricula: "Mat. CPHS 000152 PBA", fechaEmision: new Date().toISOString(),
    }, gen);
    return Response.redirect(`/certificado/${gen.id}`);
  }

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}>
      <h1 style={{ color: "#d11f2a" }}>{course.titulo}</h1>
      {/* Video YouTube NO LISTADO — embebido, no link externo. Solo visible si pagó (arriba). */}
      <div style={{ position: "relative", paddingTop: "56.25%", background: "#111", borderRadius: 10, overflow: "hidden" }}>
        <iframe
          src={`https://www.youtube.com/embed/${course.youtubeId}?rel=0`}
          title={course.titulo}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <h2 style={{ marginTop: 20 }}>Evaluación</h2>
      <form action={submitQuiz} style={{ display: "grid", gap: 14 }}>
        {course.quiz.map((q) => (
          <fieldset key={q.id} style={{ border: "1px solid #e3e6ea", borderRadius: 10, padding: 12 }}>
            <legend style={{ fontWeight: 600 }}>{q.prompt}</legend>
            {q.options.map((o) => (
              <label key={o.id} style={{ display: "block", padding: 4 }}>
                <input type={q.type === "multiple" ? "checkbox" : "radio"} name={`q_${q.id}`} value={o.id} /> {o.text}
              </label>
            ))}
          </fieldset>
        ))}
        <button style={{ padding: 12, background: "#d11f2a", color: "#fff", fontWeight: 700, border: 0, borderRadius: 9, cursor: "pointer" }}>
          Finalizar y certificar
        </button>
      </form>
    </main>
  );
}
