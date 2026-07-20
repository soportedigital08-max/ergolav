/**
 * Modelo de Cursos — EDITABLE SIN REFACTOR.
 * Hoy: stub JSON en memoria. Mañana: tabla Supabase. La UI y las rutas
 * solo consumen estas funciones, así agregar un curso / quiz es edición de datos.
 */

export interface QuizOption { id: string; text: string; correct: boolean; }
export interface QuizQuestion {
  id: string;
  prompt: string;
  type: "single" | "multiple" | "checkbox";
  options: QuizOption[];
}
export interface Course {
  id: string;
  titulo: string;
  descripcion: string;
  /** YouTube video ID (no listado). Solo se embebe tras pago. */
  youtubeId: string;
  precioArs: number;
  /** Umbral de aprobación: 0..1 proporción de preguntas correctas. */
  umbralAprob: number;
  quiz: QuizQuestion[];
}

// STUB — reemplazar por SELECT desde DB. Editable por panel en el futuro.
const COURSES: Course[] = [
  {
    id: "manejo-cargas",
    titulo: "Manejo Manual de Cargas",
    descripcion: "Postura, levantamiento y transporte seguro de cargas.",
    youtubeId: "REEMPLAZAR_ID_NO_LISTADO",
    precioArs: 15000,
    umbralAprob: 0.7,
    quiz: [
      { id: "q1", prompt: "¿Postura correcta para levantar una carga?",
        type: "single", options: [
          { id: "a", text: "Espalda encorvada y piernas estiradas", correct: false },
          { id: "b", text: "Espalda recta y piernas flexionadas", correct: true },
          { id: "c", text: "Solo brazos", correct: false },
        ]},
      { id: "q2", prompt: "¿Dónde mantener la carga?",
        type: "single", options: [
          { id: "a", text: "Lejos del cuerpo", correct: false },
          { id: "b", text: "Cerca del cuerpo", correct: true },
          { id: "c", text: "Sobre la cabeza", correct: false },
        ]},
    ],
  },
  // Agregar cursos editando este array (o la DB).
];

export function listCourses(): Course[] { return COURSES; }
export function getCourse(id: string): Course | undefined { return COURSES.find((c) => c.id === id); }
export interface QuizResult { aprobado: boolean; correctas: number; total: number; }
export function grade(quiz: QuizQuestion[], answers: Record<string, string[]>): QuizResult {
  let correctas = 0;
  for (const q of quiz) {
    const ans = answers[q.id] ?? [];
    const correctIds = q.options.filter((o) => o.correct).map((o) => o.id).sort();
    const given = [...ans].sort();
    if (JSON.stringify(correctIds) === JSON.stringify(given)) correctas++;
  }
  const total = quiz.length;
  const ratio = total ? correctas / total : 0;
  const umbral = getCourse("")?.umbralAprob ?? 0.7;
  return { aprobado: ratio >= umbral, correctas, total };
}
