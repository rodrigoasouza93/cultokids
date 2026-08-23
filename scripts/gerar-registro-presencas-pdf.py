from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "modelo-registro-presencas-culto-kids.pdf"

PAGE_W, PAGE_H = landscape(A4)
MARGIN = 9 * mm
BLUE = colors.HexColor("#0078D7")
DARK_BLUE = colors.HexColor("#005A9E")
TEXT = colors.HexColor("#1F2933")
LINE = colors.HexColor("#8FA7B8")
NUM_STUDENTS = 35
NUM_DATES = 5


def draw_round_rect(c, x, y, w, h, fill, stroke=None, radius=4):
    c.setFillColor(fill)
    if stroke:
        c.setStrokeColor(stroke)
    else:
        c.setStrokeColor(fill)
    c.roundRect(x, y, w, h, radius, stroke=1, fill=1)


def centered_text(c, text, x, y, w, size=9, bold=False, color=TEXT):
    c.setFillColor(color)
    c.setFont("Helvetica-Bold" if bold else "Helvetica", size)
    c.drawCentredString(x + w / 2, y, text)


def left_text(c, text, x, y, size=9, bold=False, color=TEXT):
    c.setFillColor(color)
    c.setFont("Helvetica-Bold" if bold else "Helvetica", size)
    c.drawString(x, y, text)


def line_field(c, label, x, y, w, label_w=24 * mm):
    left_text(c, label, x, y + 2, 10, bold=True, color=DARK_BLUE)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.8)
    c.line(x + label_w, y, x + w, y)


def draw_attendance_table(c, x, y_top, w, row_h, num_rows=NUM_STUDENTS):
    num_w = 8 * mm
    name_w = 72 * mm
    date_w = 27 * mm
    obs_w = w - num_w - name_w - (date_w * NUM_DATES)
    header_h = 11 * mm

    columns = [
        ("#", num_w),
        ("Nome do aluno", name_w),
        *[(f"Encontro {idx}\nData: ___/___", date_w) for idx in range(1, NUM_DATES + 1)],
        ("Observações", obs_w),
    ]

    draw_round_rect(c, x, y_top - header_h, w, header_h, BLUE, BLUE, radius=3)
    c.setStrokeColor(colors.white)
    c.setLineWidth(0.6)

    current_x = x
    for label, col_w in columns:
        lines = label.split("\n")
        centered_text(c, lines[0], current_x, y_top - 5 * mm, col_w, 9, bold=True, color=colors.white)
        if len(lines) > 1:
            centered_text(c, lines[1], current_x, y_top - 9 * mm, col_w, 7.5, color=colors.white)
        c.line(current_x, y_top - header_h, current_x, y_top)
        current_x += col_w
    c.line(x + w, y_top - header_h, x + w, y_top)

    table_h = header_h + (row_h * num_rows)
    for row in range(num_rows):
        y = y_top - header_h - (row * row_h)
        if row % 2 == 0:
            c.setFillColor(colors.HexColor("#F8FCFF"))
            c.rect(x, y - row_h, w, row_h, stroke=0, fill=1)

    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.rect(x, y_top - table_h, w, table_h, stroke=1, fill=0)

    current_x = x
    for _, col_w in columns:
        c.line(current_x, y_top - table_h, current_x, y_top)
        current_x += col_w
    c.line(x + w, y_top - table_h, x + w, y_top)

    number_baseline_offset = row_h / 2 + 2.6
    for row in range(num_rows):
        y = y_top - header_h - (row * row_h)
        c.setStrokeColor(LINE)
        c.line(x, y - row_h, x + w, y - row_h)
        centered_text(c, str(row + 1), x, y - number_baseline_offset, num_w, 7.5, color=TEXT)

    return y_top - table_h


def build_pdf():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUTPUT), pagesize=landscape(A4))

    c.setTitle("Modelo de Registro de Presenças - Culto Kids")
    c.setAuthor("Culto Kids")

    content_w = PAGE_W - 2 * MARGIN
    draw_round_rect(c, MARGIN, PAGE_H - MARGIN - 17 * mm, content_w, 17 * mm, BLUE, BLUE, radius=5)
    left_text(c, "Culto Kids", MARGIN + 7 * mm, PAGE_H - MARGIN - 6.5 * mm, 17, bold=True, color=colors.white)
    left_text(c, "Ficha mensal de chamada", MARGIN + 7 * mm, PAGE_H - MARGIN - 12.5 * mm, 10.5, color=colors.white)
    left_text(
        c,
        "Em cada encontro, registre manualmente a presença ou a falta de cada aluno.",
        MARGIN + 70 * mm,
        PAGE_H - MARGIN - 10.5 * mm,
        9.5,
        color=colors.white,
    )

    field_y_1 = PAGE_H - MARGIN - 25 * mm
    field_y_2 = PAGE_H - MARGIN - 33 * mm
    half_w = (content_w - 12 * mm) / 2
    line_field(c, "Turma:", MARGIN, field_y_1, half_w, label_w=18 * mm)
    line_field(c, "Mês/Ano:", MARGIN + half_w + 12 * mm, field_y_1, half_w, label_w=23 * mm)
    line_field(c, "Professor(a):", MARGIN, field_y_2, half_w, label_w=31 * mm)
    line_field(c, "Tema do mês:", MARGIN + half_w + 12 * mm, field_y_2, half_w, label_w=31 * mm)

    table_top = field_y_2 - 5 * mm
    draw_attendance_table(c, MARGIN, table_top, content_w, 4 * mm)

    c.showPage()
    c.save()


if __name__ == "__main__":
    build_pdf()
    print(OUTPUT)
