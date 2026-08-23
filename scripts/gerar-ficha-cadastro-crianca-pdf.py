from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "ficha-cadastro-crianca-culto-kids.pdf"

PAGE_W, PAGE_H = A4
MARGIN = 12 * mm
CONTENT_W = PAGE_W - 2 * MARGIN

BLUE = colors.HexColor("#0078D7")
DARK_BLUE = colors.HexColor("#005A9E")
LIGHT_BLUE = colors.HexColor("#EAF5FF")
TEXT = colors.HexColor("#1F2933")
MUTED = colors.HexColor("#526675")
LINE = colors.HexColor("#8FA7B8")
WHITE = colors.white


def draw_round_rect(c, x, y, w, h, fill, stroke=None, radius=4):
    c.setFillColor(fill)
    c.setStrokeColor(stroke or fill)
    c.roundRect(x, y, w, h, radius, stroke=1, fill=1)


def draw_text(c, text, x, y, size=9, bold=False, color=TEXT):
    c.setFillColor(color)
    c.setFont("Helvetica-Bold" if bold else "Helvetica", size)
    c.drawString(x, y, text)


def wrap_text(text, font_name, size, max_width):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if not current or stringWidth(candidate, font_name, size) <= max_width:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_wrapped_text(c, text, x, y, max_width, size=8.5, leading=11, color=TEXT, bold=False):
    font_name = "Helvetica-Bold" if bold else "Helvetica"
    c.setFillColor(color)
    c.setFont(font_name, size)
    for line in wrap_text(text, font_name, size, max_width):
        c.drawString(x, y, line)
        y -= leading
    return y


def section_title(c, title, y_top):
    height = 6.5 * mm
    draw_round_rect(c, MARGIN, y_top - height, CONTENT_W, height, DARK_BLUE, DARK_BLUE, radius=2.5)
    draw_text(c, title, MARGIN + 4 * mm, y_top - 4.5 * mm, 10, bold=True, color=WHITE)
    return y_top - height


def line_field(c, label, x, y, w, label_w):
    draw_text(c, label, x, y + 1.5, 8.5, bold=True, color=DARK_BLUE)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.line(x + label_w, y, x + w, y)


def boxed_field(c, label, x, y_top, w, h):
    draw_text(c, label, x, y_top - 3.5 * mm, 8.5, bold=True, color=DARK_BLUE)
    box_top = y_top - 5.5 * mm
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.roundRect(x, box_top - h, w, h, 2, stroke=1, fill=0)
    return box_top - h


def checkbox(c, x, y, label):
    size = 3.5 * mm
    c.setStrokeColor(DARK_BLUE)
    c.setLineWidth(0.8)
    c.rect(x, y - 0.6 * mm, size, size, stroke=1, fill=0)
    draw_text(c, label, x + size + 2 * mm, y, 8.5, color=TEXT)


def build_pdf():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUTPUT), pagesize=A4)
    c.setTitle("Ficha de Cadastro da Criança - Culto Kids")
    c.setAuthor("Culto Kids")

    header_h = 22 * mm
    header_y = PAGE_H - MARGIN - header_h
    draw_round_rect(c, MARGIN, header_y, CONTENT_W, header_h, BLUE, BLUE, radius=5)
    draw_text(c, "Culto Kids", MARGIN + 7 * mm, header_y + 12.5 * mm, 18, bold=True, color=WHITE)
    draw_text(c, "Ficha de cadastro e autorização", MARGIN + 7 * mm, header_y + 6 * mm, 10.5, color=WHITE)
    draw_text(
        c,
        "Uso interno - mantenha este documento em local seguro.",
        MARGIN + 87 * mm,
        header_y + 9 * mm,
        9,
        color=WHITE,
    )

    y = header_y - 7 * mm
    half_w = (CONTENT_W - 8 * mm) / 2
    line_field(c, "Igreja/unidade:", MARGIN, y, half_w, 30 * mm)
    line_field(c, "Data do cadastro:", MARGIN + half_w + 8 * mm, y, half_w, 32 * mm)

    y -= 7 * mm
    y = section_title(c, "1. Dados da criança", y)
    y -= 6 * mm
    line_field(c, "Nome completo:", MARGIN, y, CONTENT_W, 29 * mm)

    y -= 8 * mm
    third_w = (CONTENT_W - 12 * mm) / 3
    line_field(c, "Nascimento:", MARGIN, y, third_w, 23 * mm)
    line_field(c, "Idade:", MARGIN + third_w + 6 * mm, y, third_w, 14 * mm)
    line_field(c, "Turma:", MARGIN + 2 * (third_w + 6 * mm), y, third_w, 15 * mm)

    y -= 7 * mm
    y = section_title(c, "2. Informações importantes para o cuidado", y)
    y -= 3 * mm
    y = boxed_field(
        c,
        "Alergias, restrições alimentares ou medicamentos de uso contínuo:",
        MARGIN,
        y,
        CONTENT_W,
        12 * mm,
    )
    y -= 3 * mm
    y = boxed_field(
        c,
        "Deficiência, necessidade de acessibilidade ou cuidado específico que a equipe deve conhecer:",
        MARGIN,
        y,
        CONTENT_W,
        12 * mm,
    )

    y -= 5 * mm
    y = section_title(c, "3. Responsáveis e contatos", y)
    y -= 6 * mm
    line_field(c, "Responsável 1:", MARGIN, y, CONTENT_W, 27 * mm)
    y -= 8 * mm
    line_field(c, "Parentesco:", MARGIN, y, half_w, 23 * mm)
    line_field(c, "Telefone/WhatsApp:", MARGIN + half_w + 8 * mm, y, half_w, 36 * mm)

    y -= 8 * mm
    line_field(c, "Responsável 2:", MARGIN, y, CONTENT_W, 27 * mm)
    y -= 8 * mm
    line_field(c, "Parentesco:", MARGIN, y, half_w, 23 * mm)
    line_field(c, "Telefone/WhatsApp:", MARGIN + half_w + 8 * mm, y, half_w, 36 * mm)

    y -= 8 * mm
    line_field(c, "Contato de emergência:", MARGIN, y, half_w, 40 * mm)
    line_field(c, "Telefone:", MARGIN + half_w + 8 * mm, y, half_w, 20 * mm)

    y -= 3 * mm
    y = boxed_field(
        c,
        "Pessoas autorizadas a buscar a criança (nome e parentesco):",
        MARGIN,
        y,
        CONTENT_W,
        10 * mm,
    )

    y -= 5 * mm
    y = section_title(c, "4. Autorização para participação", y)
    y -= 5 * mm
    authorization = (
        "Declaro que sou pai, mãe ou responsável legal pela criança identificada nesta ficha e autorizo "
        "sua participação nas atividades presenciais do Culto Kids, incluindo aulas bíblicas, músicas, "
        "brincadeiras, dinâmicas e atividades manuais adequadas à faixa etária. Confirmo que as informações "
        "fornecidas são verdadeiras e comprometo-me a comunicar alterações relevantes."
    )
    y = draw_wrapped_text(c, authorization, MARGIN + 2 * mm, y, CONTENT_W - 4 * mm, size=8.3, leading=10.5)

    y -= 2 * mm
    draw_text(c, "Em caso de urgência, autorizo a equipe a acionar o serviço de emergência:", MARGIN, y, 8.5, bold=True)
    checkbox(c, MARGIN + 116 * mm, y, "Sim")
    checkbox(c, MARGIN + 142 * mm, y, "Não")

    y -= 8 * mm
    privacy_h = 18 * mm
    draw_round_rect(c, MARGIN, y - privacy_h, CONTENT_W, privacy_h, LIGHT_BLUE, LINE, radius=3)
    draw_text(c, "Aviso de privacidade", MARGIN + 4 * mm, y - 5 * mm, 8.5, bold=True, color=DARK_BLUE)
    privacy = (
        "Os dados desta ficha serão usados para cadastro, segurança, comunicação com os responsáveis e "
        "organização das atividades. O acesso deve ficar restrito à equipe autorizada. Para consultar, "
        "corrigir ou solicitar informações sobre o uso dos dados, procure a liderança do Culto Kids."
    )
    draw_wrapped_text(c, privacy, MARGIN + 4 * mm, y - 9.5 * mm, CONTENT_W - 8 * mm, size=7.5, leading=9, color=MUTED)
    y -= privacy_h + 7 * mm

    line_field(c, "Cidade:", MARGIN, y, half_w, 17 * mm)
    line_field(c, "Data:", MARGIN + half_w + 8 * mm, y, half_w, 14 * mm)
    y -= 9 * mm
    line_field(c, "Nome do responsável legal:", MARGIN, y, CONTENT_W, 48 * mm)
    y -= 10 * mm
    line_field(c, "Assinatura:", MARGIN, y, CONTENT_W, 21 * mm)

    draw_text(
        c,
        "Documento administrativo confidencial. Não fotografe nem compartilhe em grupos ou redes sociais.",
        MARGIN,
        7 * mm,
        7.5,
        color=MUTED,
    )

    c.showPage()
    c.save()


if __name__ == "__main__":
    build_pdf()
    print(OUTPUT)
