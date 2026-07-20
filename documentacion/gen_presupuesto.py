#!/usr/bin/env python3
# Genera Presupuesto_ERGOLAV.pdf (carta + cuadros) sin dependencias externas salvo reportlab.
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                HRFlowable, KeepTogether)

OUT = r"D:/paginas web/soporte digitaL/proyectos clientes/Leandro Esquenone/documentacion/Presupuesto_ERGOLAV.pdf"
ROJO = colors.HexColor("#d11f2a")
NEGRO = colors.HexColor("#1a1a1a")
GRIS = colors.HexColor("#5b6168")
GRIS_BG = colors.HexColor("#f4f5f7")
LINEA = colors.HexColor("#e3e6ea")

ss = getSampleStyleSheet()
H1 = ParagraphStyle("H1", parent=ss["Title"], textColor=ROJO, fontSize=20, spaceAfter=2, alignment=TA_LEFT, fontName="Helvetica-Bold")
SUB = ParagraphStyle("SUB", parent=ss["Normal"], textColor=GRIS, fontSize=9, spaceAfter=8)
H2 = ParagraphStyle("H2", parent=ss["Heading2"], textColor=NEGRO, fontSize=13, spaceBefore=10, spaceAfter=4, fontName="Helvetica-Bold")
P = ParagraphStyle("P", parent=ss["Normal"], textColor=NEGRO, fontSize=9.5, leading=13, spaceAfter=4)
SMALL = ParagraphStyle("SMALL", parent=ss["Normal"], textColor=GRIS, fontSize=8, leading=10)
CELL = ParagraphStyle("CELL", parent=ss["Normal"], fontSize=8.5, leading=11, textColor=NEGRO)
CELLR = ParagraphStyle("CELLR", parent=CELL, alignment=2)  # right
CELLH = ParagraphStyle("CELLH", parent=CELL, textColor=colors.white, fontName="Helvetica-Bold")
NOTE = ParagraphStyle("NOTE", parent=ss["Normal"], fontSize=8, leading=10, textColor=GRIS, spaceBefore=3)

story = []
def hr(): story.append(HRFlowable(width="100%", thickness=1, color=LINEA, spaceBefore=4, spaceAfter=6))

# --- Encabezado ---
story.append(Paragraph("ERGOLAV", H1))
story.append(Paragraph("ERGONOMÍA · HIGIENE · SEGURIDAD&nbsp;&nbsp;|&nbsp;&nbsp;Presupuesto de plataforma online y Constancia Digital (SRT)", SUB))
hr()

# --- Carta ---
story.append(Paragraph("Presentación", H2))
carta = (
 "Estimado Leandro: a continuación detallamos la propuesta para llevar adelante la "
 "<b>plataforma online de cursos</b> de ERGOLAV, pensada para que cualquier persona acceda "
 "de forma simple (también desde el celular) y, al finalizar, reciba una "
 "<b>Constancia Digital de Capacitación con respaldo de la Superintendencia de Riesgos del Trabajo (SRT)</b>, "
 "válida ante empleadores y A.R.T. y verificable por código QR."
)
story.append(Paragraph(carta, P))
story.append(Paragraph(
 "El sistema contempla tanto capacitaciones <b>virtuales</b> como <b>presenciales</b> (se registran en el mismo módulo), "
 "y permite que las empresas adquieran cupones para capacitar a su personal, cada uno con su propio certificado personal.", P))
story.append(Spacer(1, 4))

# --- Cuadro 1: Movida inicial ---
story.append(Paragraph("1) Inversión inicial (movida cerrada)", H2))
def row(c0,c1,c2,c3, head=False):
    st = CELLH if head else CELL
    stR = CELLH if head else CELLR
    return [Paragraph(c0,st), Paragraph(c1,st), Paragraph(c2,stR), Paragraph(c3,stR)]
data = [ row("Ítem","Detalle","AR$","USD",head=True) ]
data.append(row("Gestión de dominio ergolav.com.ar","Costo NIC $8.500 + markup x3 (compra + DNS + soporte)","25.500","21,25"))
data.append(row("Armado de la plataforma","Catálogo + pago + curso + Constancia Digital + panel interno + verificación QR + responsivo (mobile-first)","A definir*","A definir*"))
data.append(row("Hosting Node.js (wnPower Reseller I)","Cubierto por infraestructura del proveedor — $0 para el cliente en el inicio","0","0"))
t = Table(data, colWidths=[52*mm, 78*mm, 22*mm, 18*mm])
t.setStyle(TableStyle([
    ("BACKGROUND",(0,0),(-1,0),ROJO),
    ("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white, GRIS_BG]),
    ("GRID",(0,0),(-1,-1),0.5,LINEA),
    ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
    ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5),
    ("LEFTPADDING",(0,0),(-1,-1),6),("RIGHTPADDING",(0,0),(-1,-1),6),
]))
story.append(t)
story.append(Paragraph("* El valor del armado es una <b>movida cerrada</b> (no por hora). Se completa al enviar la propuesta. El hosting no suma costo mensual al inicio porque el proveedor ya cuenta con la infraestructura.", NOTE))

# --- Cuadro 2: costos operativos (a cargo del cliente, fuera de la movida) ---
story.append(Paragraph("2) Costos operativos (a cargo del cliente, fuera de la movida)", H2))
data2 = [ row("Ítem","Detalle","AR$","USD",head=True) ]
data2.append(row("Mercado Pago","Comisión ~6% a ~12% por venta (sin mensualidad). Cuenta del cliente.","a cargo cliente","a cargo cliente"))
data2.append(row("Certificado digital ARSAT","Tasa única que gestiona Leandro. Habilita firma criptográfica (Nivel B).","a cargo cliente","a cargo cliente"))
data2.append(row("Base de datos (Supabase/Neon)","Arranca gratis; ~US$25/mes solo si escala mucho.","0 → ~30.000/mes","0 → 25/mes"))
data2.append(row("Dominio (anual, al renovar)","~$8.500/año.","8.500/año","~7/año"))
t2 = Table(data2, colWidths=[52*mm, 78*mm, 22*mm, 18*mm])
t2.setStyle(TableStyle([
    ("BACKGROUND",(0,0),(-1,0),ROJO),
    ("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white, GRIS_BG]),
    ("GRID",(0,0),(-1,-1),0.5,LINEA),
    ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
    ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5),
    ("LEFTPADDING",(0,0),(-1,-1),6),("RIGHTPADDING",(0,0),(-1,-1),6),
]))
story.append(t2)
story.append(Paragraph("Cotización de referencia para el cuadro dual: <b>USD 1 = $1.200 AR</b> (julio 2026, valor ilustrativo — ajustar al cambio real).", NOTE))

# --- Cuadro 3: totales ---
story.append(Paragraph("3) Total a abonar al proveedor (ahora)", H2))
data3 = [ row("Concepto","","AR$","USD",head=True) ]
data3.append(row("Gestión de dominio (movida)","","25.500","21,25"))
data3.append(row("Armado de plataforma (movida)","","A definir*","A definir*"))
data3.append(row("TOTAL INICIAL","","25.500 + armado","21,25 + armado"))
t3 = Table(data3, colWidths=[52*mm, 78*mm, 22*mm, 18*mm])
t3.setStyle(TableStyle([
    ("BACKGROUND",(0,0),(-1,0),ROJO),
    ("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white, GRIS_BG]),
    ("GRID",(0,0),(-1,-1),0.5,LINEA),
    ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
    ("FONTNAME",(0,-1),(-1,-1),"Helvetica-Bold"),
    ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5),
    ("LEFTPADDING",(0,0),(-1,-1),6),("RIGHTPADDING",(0,0),(-1,-1),6),
]))
story.append(t3)

# --- Cuadro 4: mantenimiento opcional ---
story.append(Paragraph("4) Mensualidad opcional de mantenimiento", H2))
data4 = [ row("Ítem","Detalle","AR$","USD",head=True) ]
data4.append(row("Mantenimiento + soporte + backups + actualizar cursos/quizzes","Equivalente a 1–2 hs/mes. Sugerido.","A definir","A definir"))
t4 = Table(data4, colWidths=[52*mm, 78*mm, 22*mm, 18*mm])
t4.setStyle(TableStyle([
    ("BACKGROUND",(0,0),(-1,0),ROJO),
    ("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white, GRIS_BG]),
    ("GRID",(0,0),(-1,-1),0.5,LINEA),
    ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
    ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5),
    ("LEFTPADDING",(0,0),(-1,-1),6),("RIGHTPADDING",(0,0),(-1,-1),6),
]))
story.append(t4)

# --- Cierre ---
story.append(Spacer(1, 6))
story.append(Paragraph("Facilidad de actualización", H2))
story.append(Paragraph(
 "La plataforma se construye con un panel de edición: agregar cursos, videos, evaluaciones o textos "
 "no requiere reprogramar, sino cargarlos desde el panel. Así podés ampliar el catálogo cuando quieras.", P))
story.append(Spacer(1, 4))
story.append(Paragraph("Adjuntos", H2))
story.append(Paragraph("Junto con este presupuesto enviamos un <b>prototipo visual</b> (mockup) del recorrido del alumno. "
 "Es una maqueta sujeta a modificaciones; sirve para que veas cómo quedaría en el celular y en la computadora.", P))
hr()
story.append(Paragraph("Soporte Digital — desarrollo web. Cotización referencia USD 1 = $1.200 AR. Presupuesto válido para la propuesta ERGOLAV.", SMALL))

doc = SimpleDocTemplate(OUT, pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=16*mm, bottomMargin=16*mm,
                        title="Presupuesto ERGOLAV", author="Soporte Digital")
doc.build(story)
print("PDF generado:", OUT)
