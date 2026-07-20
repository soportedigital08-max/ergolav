import type { ReactNode } from "react";

export const metadata = {
  title: "ERGOLAV · Cursos y Constancia Digital",
  description: "Plataforma de capacitaciones online con Constancia Digital avalada por norma SRT.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, background: "#f4f5f7" }}>{children}</body>
    </html>
  );
}
