#!/usr/bin/env python3
# Genera Propuesta_Comercial_ERGOLAV.pdf (es, sin precios de mercado, con tu numeración).
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
                                 Image, ListFlowable, ListItem, HRFlowable)
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.lib.utils import ImageReader
import os

AZUL = colors.HexColor("#0f3d57")
AZUL2 = colors.HexColor("#1b6ea8")
NARANJA = colors.HexColor("#f39200")
GRIS = colors.HexColor("#5b6b73")
BG = colors.HexColor("#f4f6f8")
BASE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(BASE, "..", "logo soportedigital", "logo-sin-fondo-soporte-digital.png")

styles = getSampleStyleSheet()
def S(name, **kw):
    base = kw.pop("parent", styles["Normal"])
    return ParagraphStyle(name, parent=base, **kw)

h1 = S("h1", parent=styles["Heading1"], textColor=AZUL, fontSize=18, spaceAfter=6, spaceBefore=10)
h2 = S("h2", parent=styles["Heading2"], textColor=AZUL2, fontSize=13, spaceAfter=4, spaceBefore=10)
body = S("body", fontSize=10.5, leading=15, textColor=colors.HexColor("#1a2730"), spaceAfter=6)
bullet = S("bullet", fontSize=10.5, leading=14, textColor=colors.HexColor("#1a2730"))
small = S("small", fontSize=8.5, leading=11, textColor=GRIS)
white = S("white", fontSize=10.5, leading=15, textColor=colors.white)
whiteb = S("whiteb", fontSize=13, leading=17, textColor=colors.white, fontName="Helvetica-Bold")
center = S("center", parent=body, alignment=TA_CENTER)
titlebig = S("titlebig", fontSize=26, leading=30, textColor=colors.white, fontName="Helvetica-Bold")
subwhite = S("subwhite", fontSize=12, leading=16, textColor=colors.white)

story = []

# ---- PORTADA / CABECERA ----
if os.path.exists(LOGO):
    iw, ih = ImageReader(LOGO).getSize()
    W = 40*mm
    H = W * (ih/iw)   # mantiene proporción real (sin estirar)
    img = Image(LOGO, width=W, height=H)
    img.hAlign = "LEFT"
    story.append(img)
story.append(Spacer(1, 6))
story.append(Paragraph("PROPUESTA COMERCIAL", S("pc", fontSize=10, textColor=GRIS, fontName="Helvetica-Bold")))
story.append(Paragraph("Plataforma de Capacitaciones Online — ERGOLAV", titlebig))
story.append(Spacer(1, 6))
story.append(HRFlowable(width="100%", thickness=2, color=NARANJA))
story.append(Spacer(1, 10))
story.append(Paragraph("www.soporte.digital · www.soportedigital.com.ar", S("web", fontSize=9, textColor=AZUL2, fontName="Helvetica-Bold")))

# ---- 1. INTRODUCCIÓN ----
story.append(Paragraph("1 · Qué es la plataforma", h1))
story.append(Paragraph(
    "ERGOLAV es una plataforma simple en internet donde tus alumnos pueden hacer los cursos de "
    "capacitación desde su celular o computadora, en cualquier momento. En lugar de enviar el material "
    "por WhatsApp o coordinar clases presenciales, la persona entra, mira el video, responde un "
    "cuestionario y obtiene su certificado al instante. Todo de forma clara, sin vueltas.", body))

# ---- 2. QUÉ PERMITE HACER ----
story.append(Paragraph("2 · Qué permite hacer", h1))
items2 = [
    "Vender capacitaciones online (el alumno paga o usa un código de empresa).",
    "Automatizar el proceso: pago → acceso → curso → evaluación → certificado.",
    "Generar certificados con respaldo (firma, código de verificación y acceso para el empleador).",
    "Acceso disponible las 24 horas, los 7 días de la semana.",
]
story.append(ListFlowable([ListItem(Paragraph(t, bullet), leftIndent=8) for t in items2],
                          bulletType="bullet", start="square", bulletColor=AZUL2))

# ---- 3. CÓMO FUNCIONA ----
story.append(Paragraph("3 · Cómo funciona", h1))
flujo = Table([[Paragraph("<b>Usuario ingresa</b>", center),
                Paragraph("→", center), Paragraph("<b>Accede al curso</b>", center),
                Paragraph("→", center), Paragraph("<b>Ve el video</b>", center),
                Paragraph("→", center), Paragraph("<b>Responde</b>", center),
                Paragraph("→", center), Paragraph("<b>Aprueba</b>", center),
                Paragraph("→", center), Paragraph("<b>Descarga certificado</b>", center)]],
               colWidths=[None]*11)
flujo.setStyle(TableStyle([
    ("BACKGROUND",(0,0),(0,0),BG),("BACKGROUND",(2,0),(2,0),BG),("BACKGROUND",(4,0),(4,0),BG),
    ("BACKGROUND",(6,0),(6,0),BG),("BACKGROUND",(8,0),(8,0),BG),("BACKGROUND",(10,0),(10,0),BG),
    ("TEXTCOLOR",(0,0),(0,0),AZUL),("TEXTCOLOR",(2,0),(2,0),AZUL),("TEXTCOLOR",(4,0),(4,0),AZUL),
    ("TEXTCOLOR",(6,0),(6,0),AZUL),("TEXTCOLOR",(8,0),(8,0),AZUL),("TEXTCOLOR",(10,0),(10,0),AZUL),
    ("VALIGN",(0,0),(-1,-1),"MIDDLE"),("BOX",(0,0),(-1,-1),0.5,colors.white),
    ("INNERGRID",(0,0),(-1,-1),3,colors.white),("TOPPADDING",(0,0),(-1,-1),8),("BOTTOMPADDING",(0,0),(-1,-1),8),
]))
story.append(flujo)
story.append(Spacer(1,4))
story.append(Paragraph("El acceso al curso se habilita pagando o usando un código de acceso (empresas). "
                       "Al aprobar el cuestionario se genera el certificado automáticamente.", small))

# ---- 4. QUÉ ES UN MVP ----
story.append(Paragraph("4 · Qué es un MVP", h1))
story.append(Paragraph("MVP significa <b>Producto Mínimo Viable</b>. En lenguaje simple:", body))
mvp_def = [
    "Es una primera versión funcional, lista para usar.",
    "Permite validar el sistema con usuarios reales.",
    "Incluye lo esencial para cumplir el objetivo.",
    "Puede ampliarse en el futuro con nuevas funciones.",
]
story.append(ListFlowable([ListItem(Paragraph(t, bullet), leftIndent=8) for t in mvp_def],
                          bulletType="bullet", start="square", bulletColor=AZUL2))
story.append(Paragraph("Empezamos con lo necesario para operar, y crecemos según la necesidad.", small))

# ---- 5. ALCANCE ACTUAL (MVP) ----
story.append(Paragraph("5 · Alcance actual (MVP)", h1))
mvp = [
    "Usuarios: registro por DNI y nombre, acceso simple.",
    "Cursos: catálogo con video de YouTube (no listado) dentro de la plataforma.",
    "Video: embebido, disponible solo para quien tiene el curso habilitado.",
    "Evaluación: cuestionario propio con corrección automática (aprobado / no aprobado).",
    "Certificados: PDF con datos del alumno, curso, firma y código de verificación.",
    "Acceso: mediante pago o código de uso único (para empresas).",
]
story.append(ListFlowable([ListItem(Paragraph(t, bullet), leftIndent=8) for t in mvp],
                          bulletType="bullet", start="square", bulletColor=AZUL2))
story.append(Paragraph("Diseño pensado para que cualquier persona, con o sin experiencia, pueda completar "
                       "el curso sin complicaciones.", small))

# ---- 6. EVOLUCIÓN FUTURA ----
story.append(Paragraph("6 · Evolución futura (módulos adicionales)", h1))
story.append(Paragraph("El sistema está preparado para crecer. Las siguientes mejoras son "
                       "<b>funcionalidades adicionales</b> que <b>requieren desarrollo extra</b> y se cotizan aparte:",
                       body))
fut = [
    "Firma digital certificada (ARSAT / PKI) para validación legal avanzada.",
    "Gestión de empresas: panel para asignar cupos y ver certificados de su personal.",
    "Reportes y estadísticas de capacitación.",
    "Automatizaciones: recordatorios, integraciones y flujos a medida.",
]
story.append(ListFlowable([ListItem(Paragraph(t, bullet), leftIndent=8) for t in fut],
                          bulletType="bullet", start="circle", bulletColor=NARANJA))

# ---- 7. INVERSIÓN (separada: desarrollo vs servicios adicionales) ----
story.append(Paragraph("7 · Inversión", h1))
story.append(Paragraph("<b>Desarrollo</b> (la plataforma MVP):", body))
inv = Table([
    [Paragraph("Desarrollo del MVP", body), Paragraph("$500.000", S("v", fontSize=14, textColor=AZUL, fontName="Helvetica-Bold"))],
    [Paragraph("Forma de pago", small), Paragraph("2 cuotas", body)],
], colWidths=[120*mm, 50*mm])
inv.setStyle(TableStyle([
    ("BACKGROUND",(0,0),(-1,-1),BG),
    ("BOX",(0,0),(-1,-1),0.5,colors.HexColor("#d4dde2")),
    ("INNERGRID",(0,0),(-1,-1),0.5,colors.HexColor("#d4dde2")),
    ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
    ("TOPPADDING",(0,0),(-1,-1),7),("BOTTOMPADDING",(0,0),(-1,-1),7),
    ("LEFTPADDING",(0,0),(-1,-1),10),
]))
story.append(inv)
story.append(Paragraph("<b>Servicios adicionales</b> (NO incluidos en el desarrollo):", body))
svc = Table([
    [Paragraph("Hosting mensual", body), Paragraph("$45.000 / mes", S("v2", fontSize=13, textColor=AZUL, fontName="Helvetica-Bold"))],
    [Paragraph("Dominio anual", body), Paragraph("$30.000 / año", S("v3", fontSize=13, textColor=AZUL, fontName="Helvetica-Bold"))],
], colWidths=[120*mm, 50*mm])
svc.setStyle(TableStyle([
    ("BACKGROUND",(0,0),(-1,-1),colors.HexColor("#fff7e6")),
    ("BOX",(0,0),(-1,-1),0.5,colors.HexColor("#f3d99b")),
    ("INNERGRID",(0,0),(-1,-1),0.5,colors.HexColor("#f3d99b")),
    ("VALIGN",(0,0),(-1,-1),"MIDDLE"),
    ("TOPPADDING",(0,0),(-1,-1),7),("BOTTOMPADDING",(0,0),(-1,-1),7),
    ("LEFTPADDING",(0,0),(-1,-1),10),
]))
story.append(svc)
story.append(Paragraph("⚠ El hosting y el dominio son costos operativos recurrentes del funcionamiento de la "
                       "plataforma en internet y <b>no están incluidos</b> en el valor de desarrollo.", small))

# ---- 8. TIEMPOS ----
story.append(Paragraph("8 · Tiempos", h1))
story.append(Paragraph("Entrega estimada: <b>hasta 7 días</b> desde el inicio. Existe la posibilidad de "
                       "entrega anticipada según disponibilidad.", body))

# ---- CIERRE ----
story.append(Spacer(1, 8))
cierre = Table([[Paragraph("Una plataforma simple, funcional y lista para crecer con tu empresa.", whiteb)]],
               colWidths=[170*mm])
cierre.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,-1),AZUL),("TOPPADDING",(0,0),(-1,-1),12),
                            ("BOTTOMPADDING",(0,0),(-1,-1),12),("LEFTPADDING",(0,0),(-1,-1),14)]))
story.append(cierre)
story.append(Spacer(1, 6))
story.append(Paragraph("Propuesta preparada por Soporte Digital · Demostración sujeta a modificaciones.",
                       small))

def footer(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(AZUL); canvas.rect(0, 0, A4[0], 8, fill=1, stroke=0)
    canvas.setFillColor(GRIS); canvas.setFont("Helvetica", 8)
    canvas.drawString(18*mm, 14*mm, "ERGOLAV · Propuesta Comercial · Soporte Digital")
    canvas.drawRightString(A4[0]-18*mm, 14*mm, "Página %d" % doc.page)
    canvas.restoreState()

out = os.path.join(BASE, "Propuesta_Comercial_ERGOLAV.pdf")
doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=18*mm, rightMargin=18*mm,
                        topMargin=16*mm, bottomMargin=20*mm,
                        title="Propuesta Comercial ERGOLAV", author="Soporte Digital")
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print("PDF generado:", out)
