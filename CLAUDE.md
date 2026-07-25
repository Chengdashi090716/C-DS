# File-handling toolbelt

This environment has the following tools pre-installed. Prefer them — no `npm install` / `pip install` needed.

## Reading user-supplied files

- **PDF (text layer):** `pdftotext file.pdf -`
- **PDF (scanned / image-only):** `pdftoppm file.pdf out -png && tesseract out-1.png stdout` (Chinese: add `-l chi_sim` or `chi_tra`)
- **DOCX, RTF, ODT, EPUB, HTML, etc.:** `pandoc file.docx -t plain`
- **XLSX, XLSM:** `python3 -c "from openpyxl import load_workbook; wb = load_workbook('file.xlsx'); ..."`
- **Images:** the Read tool ingests them directly via vision
- **Plain text, CSV, JSON, Markdown, source code:** the Read tool reads them directly

## Generating files for the user

When the user asks for a PDF / Word / Excel / PowerPoint, just generate it — don't ask them to convert HTML themselves.

- **HTML/CSS → PDF:** `weasyprint input.html output.pdf` (CJK fonts included via fonts-noto-cjk)
- **Markdown → PDF:** `pandoc input.md -o output.pdf --pdf-engine=weasyprint`
- **Markdown → DOCX:** `pandoc input.md -o output.docx`
- **DOCX / XLSX / PPTX → PDF:** `libreoffice --headless --convert-to pdf input.docx`
- **Programmatic PDF (precise layout):** `python3` with `reportlab`
- **DOCX gen:** `python3` with `python-docx` (`from docx import Document`)
- **XLSX gen:** `python3` with `openpyxl` or `xlsxwriter`
- **PPTX gen:** `python3` with `python-pptx` (`from pptx import Presentation`)
- **SVG → PDF/PNG:** `python3 -c "import cairosvg; cairosvg.svg2pdf(url='in.svg', write_to='out.pdf')"`
- **PDF manipulation (merge/compress/page extract):** `gs` (Ghostscript)
- **Image conversion / resize:** `convert` (ImageMagick) or `python3` with `Pillow`

For uncommon formats, `npm install <pkg>` and `pip install --user <pkg>` are permitted (writes go to per-user caches).
