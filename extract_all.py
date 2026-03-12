import zipfile
import os
import xml.etree.ElementTree as ET

def get_docx_text(path):
    """
    Extracts text from a .docx file by reading its internal XML (word/document.xml).
    """
    try:
        with zipfile.ZipFile(path) as z:
            xml_content = z.read('word/document.xml')
        
        tree = ET.fromstring(xml_content)
        namespace = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
        
        paragraphs = []
        for p in tree.findall('.//w:p', namespace):
            texts = p.findall('.//w:t', namespace)
            if texts:
                paragraphs.append(''.join(t.text for t in texts))
        
        return '\n'.join(paragraphs)
    except Exception as e:
        return f"Error extracting {path}: {e}"

files = [
    "Articolo per giornale 2.docx",
    "Articolo per il giornale corretto.docx",
    "christian damone corretto.docx",
    "Cime Tempestose.docx",
    "INTERVISTA PROF FERRARO.docx",
    "Il Maracanazo (1) corretto.docx",
    "LA BELLAVITA Felice De Vita.docx",
    "RECENSIONE KID YUGI VINCENZO PIROZZI.docx",
    "Roberta Guarino.docx"
]

with open("full_extracted_texts.txt", "w", encoding="utf-8") as f:
    for filename in files:
        if os.path.exists(filename):
            f.write(f"=== FILE: {filename} ===\n")
            f.write(get_docx_text(filename))
            f.write("\n\n")
        else:
            f.write(f"=== FILE: {filename} NOT FOUND ===\n\n")

print("Extraction complete. See full_extracted_texts.txt")
