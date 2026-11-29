"""Create the editable English student handbook from the repository assignment."""
from pathlib import Path
import re
from docx import Document
from docx.shared import Mm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs" / "Portfolio_Student_Handbook_EN.docx"
OUTPUT.parent.mkdir(exist_ok=True)
doc = Document()
section = doc.sections[0]
section.page_width, section.page_height = Mm(210), Mm(297)
section.top_margin, section.bottom_margin = Mm(19), Mm(19)
section.left_margin, section.right_margin = Mm(21), Mm(21)
section.footer_distance = Mm(9)

for style_name in ["Normal", "Title", "Subtitle", "Heading 1", "Heading 2", "Heading 3", "List Bullet", "List Number"]:
    style = doc.styles[style_name]
    style.font.name = "Calibri"
    style.font.color.rgb = RGBColor(0, 0, 0)
    style.paragraph_format.space_after = Pt(6)
    style.paragraph_format.line_spacing = 1.13
doc.styles["Normal"].font.size = Pt(11)
doc.styles["Title"].font.size = Pt(28)
doc.styles["Title"].font.bold = True
doc.styles["Subtitle"].font.size = Pt(13)
for style in doc.styles:
    for border_node in list(style.element.xpath('.//w:pBdr')):
        border_node.getparent().remove(border_node)
for title_style in [doc.styles["Title"], doc.styles["Subtitle"]]:
    for underline_node in list(title_style.element.xpath('.//w:u')):
        underline_node.getparent().remove(underline_node)
for name, size in [("Heading 1", 17), ("Heading 2", 13), ("Heading 3", 11.5)]:
    style = doc.styles[name]
    style.font.size = Pt(size)
    style.font.bold = True
    style.paragraph_format.space_before = Pt(13)
    style.paragraph_format.space_after = Pt(6)
    style.paragraph_format.keep_with_next = True
code_style = doc.styles.add_style("Code Sample", 1)
code_style.font.name = "Consolas"
code_style.font.size = Pt(9)
code_style.font.color.rgb = RGBColor(0, 0, 0)
code_style.paragraph_format.line_spacing = 1.05
code_style.paragraph_format.left_indent = Mm(5)
code_style.paragraph_format.space_after = Pt(9)
code_style.paragraph_format.keep_together = True

props = doc.core_properties
props.title = "Personal Portfolio Project"
props.subject = "English HTML and CSS student assignment with macOS and Windows setup"
props.author = "Mai Thanh Toan"
props.last_modified_by = "Mai Thanh Toan"
props.keywords = "HTML, CSS, portfolio, middle school, macOS, TextEdit"
props.comments = ""
props.language = "en-US"

def text_clean(text):
    return text.replace("—", "-").replace("–", "-").replace("’", "'").replace("“", '"').replace("”", '"').replace("…", "...")

def heading_clean(text):
    return re.sub(r"[^\w\s]", "", text_clean(text)).strip()

def url_for(target):
    if target.startswith("dist/downloads/"):
        return "https://github.com/toanlion24/Web-Course-2/raw/refs/heads/main/" + target
    if target.startswith("dist/"):
        return "https://github.com/toanlion24/Web-Course-2/tree/main/" + target
    if target == "LICENSE":
        return "https://github.com/toanlion24/Web-Course-2/blob/main/LICENSE"
    return target

def hyperlink(paragraph, label, target, color="1F4E79"):
    item = OxmlElement("w:hyperlink")
    item.set(qn("r:id"), paragraph.part.relate_to(url_for(target), RT.HYPERLINK, is_external=True))
    run = OxmlElement("w:r")
    properties = OxmlElement("w:rPr")
    paint = OxmlElement("w:color"); paint.set(qn("w:val"), color); properties.append(paint)
    underline = OxmlElement("w:u"); underline.set(qn("w:val"), "single"); properties.append(underline)
    run.append(properties)
    node = OxmlElement("w:t"); node.text = text_clean(label); run.append(node)
    item.append(run); paragraph._p.append(item)

def inline(paragraph, text):
    for piece in re.split(r"(\[[^\]]+\]\([^)]+\)|\*\*.*?\*\*|`[^`]+`)", text):
        if not piece: continue
        link = re.fullmatch(r"\[([^\]]+)\]\(([^)]+)\)", piece)
        if link: hyperlink(paragraph, link[1], link[2]); continue
        run = paragraph.add_run(text_clean(piece[2:-2] if piece.startswith("**") else piece[1:-1] if piece.startswith("`") else piece))
        if piece.startswith("**"): run.bold = True
        if piece.startswith("`"): run.font.name = "Consolas"; run.font.size = Pt(10)

def paragraph(text, style=None):
    p = doc.add_paragraph(style=style)
    inline(p, text)
    p.paragraph_format.widow_control = True
    return p

def table(rows):
    if rows[0][0] == "Template":
        rows = [r[:3] for r in rows]
        widths = [29, 49, 90]
    elif rows[0][0] == "Area": widths = [146, 22]
    elif rows[0][0] == "Lesson": widths = [18, 31, 119]
    else: widths = [168 / len(rows[0])] * len(rows[0])
    t = doc.add_table(rows=0, cols=len(rows[0]))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    borders = OxmlElement("w:tblBorders")
    for edge in ["top", "left", "bottom", "right", "insideH", "insideV"]:
        b = OxmlElement("w:" + edge); b.set(qn("w:val"), "single"); b.set(qn("w:sz"), "5"); b.set(qn("w:color"), "D9D9D9"); borders.append(b)
    t._tbl.tblPr.append(borders)
    for row_index, values in enumerate(rows):
        row = t.add_row()
        cant = OxmlElement("w:cantSplit"); row._tr.get_or_add_trPr().append(cant)
        if row_index == 0:
            repeat = OxmlElement("w:tblHeader"); row._tr.get_or_add_trPr().append(repeat)
        for column, value in enumerate(values):
            cell = row.cells[column]
            cell.width = Mm(widths[column]); cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            cell_pr = cell._tc.get_or_add_tcPr()
            margins = OxmlElement("w:tcMar")
            for edge, amount in [("top", "90"), ("bottom", "90"), ("left", "100"), ("right", "100")]:
                m = OxmlElement("w:" + edge); m.set(qn("w:w"), amount); m.set(qn("w:type"), "dxa"); margins.append(m)
            cell_pr.append(margins)
            shade = OxmlElement("w:shd"); shade.set(qn("w:fill"), "DCE6F1" if row_index == 0 else "F5F7FA" if row_index % 2 == 0 else "FFFFFF"); cell_pr.append(shade)
            p = cell.paragraphs[0]; inline(p, value)
            p.paragraph_format.space_after = Pt(0); p.paragraph_format.line_spacing = 1.1
            if len(values) == 2 and column == 1: p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            if rows[0][0] == "Lesson" and column < 2: p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for run in p.runs:
                run.font.size = Pt(10)
                if row_index == 0: run.bold = True
    for column, width in zip(t.columns, widths): column.width = Mm(width)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)

doc.add_paragraph("Personal Portfolio Project", "Title")
doc.add_paragraph("HTML and CSS Student Handbook", "Subtitle")
paragraph("Prepared by Mai Thanh Toan | Web Course 2 | English edition")
paragraph("Create a personal website from one of five editable templates. This handbook takes you from opening your files to presenting your final portfolio, with options for Windows and macOS computers.")
paragraph("Student name: ____________________    Class: ____________________")
paragraph("Template chosen: __________________    Date: ____________________")

lines = (ROOT / "README.md").read_text(encoding="utf-8-sig").splitlines()
i = 0
number_open = False
lesson_rows = []
while i < len(lines):
    line = lines[i]
    if not line.strip(): number_open = False; i += 1; continue
    if line.startswith("# "): i += 1; continue
    if line == '## Suggested lesson plan':
        i += 1
        while i < len(lines) and not lines[i].startswith('## '):
            if lines[i].startswith('|'):
                values = [v.strip() for v in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?', v.replace(' ', '')) for v in values): lesson_rows.append(values)
            i += 1
        continue
    if line.startswith("## Notes for teachers"):
        # The student handout already explains licenses and sample content below.
        break
    if line.startswith("    "):
        block = []
        while i < len(lines) and (lines[i].startswith("    ") or not lines[i].strip()):
            block.append(lines[i][4:] if lines[i].startswith("    ") else ""); i += 1
        p = doc.add_paragraph("\n".join(block).rstrip(), "Code Sample")
        continue
    if line.startswith("|"):
        rows = []
        while i < len(lines) and lines[i].startswith("|"):
            values = [v.strip() for v in lines[i].strip().strip("|").split("|")]
            if not all(re.fullmatch(r":?-+:?", v.replace(" ", "")) for v in values): rows.append(values)
            i += 1
        table(rows); continue
    if line.startswith("### "):
        doc.add_heading(heading_clean(line[4:]), 2); i += 1; continue
    if line.startswith("## "):
        title = line[3:]
        p = doc.add_heading(heading_clean(title), 1)
        i += 1; continue
    if line.startswith("- [ ] "):
        paragraph("[ ] " + line[6:]); i += 1; continue
    if line.startswith("- "):
        p = paragraph(line[2:], "List Bullet")
        p.paragraph_format.keep_with_next = i + 1 < len(lines) and lines[i + 1].startswith('- ')
        i += 1; continue
    if re.match(r"\d+\. ", line):
        # Preserve the stated step numbers and use a hanging indent for easy reading.
        p = paragraph(line)
        p.paragraph_format.left_indent = Mm(5)
        p.paragraph_format.first_line_indent = Mm(-5)
        p.paragraph_format.keep_with_next = i + 1 < len(lines) and bool(re.match(r'\d+\. ', lines[i + 1]))
        i += 1; continue
    if line.startswith(">"):
        p = paragraph(line.lstrip("> "))
        following = next((item for item in lines[i + 1:] if item.strip()), '')
        p.paragraph_format.keep_with_next = following.startswith('>')
        i += 1; continue
    p = paragraph(line)
    following = next((item for item in lines[i + 1:] if item.strip()), '')
    if line.rstrip().endswith(':') or following.startswith('- ') or following.startswith('    '): p.paragraph_format.keep_with_next = True
    i += 1

doc.add_heading("Worked example for ToKyo", 1).paragraph_format.page_break_before = True
paragraph("Use the Gia Huy template as a starting point. Rename your working folder tokyo-portfolio. Follow all eleven tasks in this handbook, using your own interests and work rather than copying the example biography.")
doc.add_heading("Identity changes", 2)
doc.add_paragraph('<html lang="en">\n<title>ToKyo | My Portfolio</title>\n\n<a class="brand" href="#top" aria-label="ToKyo - back to top">\n  &lt;ToKyo /&gt;\n</a>\n\n<h1 id="hero-title">\n  Hi, I am ToKyo.<br>\n  <em>This is my creative space.</em>\n</h1>', "Code Sample")
paragraph("Change the name in the introduction, page description, image descriptions, and footer too. Add a real 30 to 50 word introduction, a 60 to 100 word biography, four skills, and three personal projects.")
doc.add_heading("Navigation and contact", 2)
doc.add_paragraph('<a href="#about">About Me</a>\n<a href="#projects">My Projects</a>\n<a href="#contact">Contact</a>', "Code Sample")
paragraph("Keep those destinations matched to the existing section IDs. Use a teacher-approved email address, or make the contact button link to #projects.")
doc.add_heading("Your two minute presentation", 2)
paragraph('“Hi, I am ToKyo. This is my portfolio. I started with the Gia Huy template and changed __________. My favorite project is __________ because __________. One problem I solved was __________. Next, I want to improve __________.”')

doc.add_heading("Useful HTML details", 1)
doc.add_heading("Use a PNG favicon", 2)
paragraph("Save a square PNG image as assets/favicon.png. Update the icon link in the head of your HTML file:")
doc.add_paragraph('<link rel="icon" type="image/png" href="assets/favicon.png">', "Code Sample")
doc.add_heading("Add a figure caption", 2)
paragraph("A figure groups an image with its caption. A figcaption is visible text describing that image. The alt attribute provides a text alternative and should match the image content.")
doc.add_paragraph('<figure>\n  <img src="assets/my-avatar.png" alt="An avatar I drew">\n  <figcaption>My original avatar design.</figcaption>\n</figure>', "Code Sample")

doc.add_heading("Teacher notes and sources", 1)
if lesson_rows:
    doc.add_heading('Suggested lesson plan', 2)
    table(lesson_rows)
paragraph("The example characters, projects, and learning journeys are fictional classroom material. Students can edit all HTML, CSS, and SVG source and replace image assets. Keep the MIT license and the bundled font license files with redistributed copies.")
paragraph("Figma is an earlier visual reference. Some original wording may differ from the English website source. Students should update their own desktop and mobile copies as part of Task 10.")
paragraph("The maintenance generator is for preparing reference copies. Students should edit their own files directly and do not need Node.js, a terminal, or a build command.")
paragraph("Repository: [Web Course 2](https://github.com/toanlion24/Web-Course-2)")
paragraph("Source for macOS setup: [Apple TextEdit HTML guide](https://support.apple.com/guide/textedit/work-with-html-documents-txted0b6cd61/mac)")
paragraph("Source for browser editing: [VS Code for the Web guide](https://code.visualstudio.com/docs/remote/vscode-web)")

footer = section.footer.paragraphs[0]
footer.alignment = WD_ALIGN_PARAGRAPH.RIGHT
run = footer.add_run("Portfolio Project  |  Page "); run.font.size = Pt(9)
field = OxmlElement("w:fldSimple"); field.set(qn("w:instr"), "PAGE"); footer._p.append(field)
doc.save(OUTPUT)
print(OUTPUT)
