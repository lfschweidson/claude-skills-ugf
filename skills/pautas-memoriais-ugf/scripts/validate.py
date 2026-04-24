#!/usr/bin/env python3
"""
Valida arquivos .docx gerados para garantir que abrem corretamente.
Verifica: XML bem-formado, estrutura OOXML, elementos obrigatórios.
"""

import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path


def validate_docx(filepath: str) -> dict:
    """Valida um arquivo .docx e retorna resultado."""
    result = {"file": filepath, "valid": True, "errors": [], "warnings": []}
    path = Path(filepath)

    if not path.exists():
        result["valid"] = False
        result["errors"].append(f"Arquivo não encontrado: {filepath}")
        return result

    if not path.suffix.lower() == ".docx":
        result["valid"] = False
        result["errors"].append("Extensão não é .docx")
        return result

    try:
        with zipfile.ZipFile(filepath, "r") as zf:
            # 1. Verificar se é ZIP válido
            bad = zf.testzip()
            if bad:
                result["valid"] = False
                result["errors"].append(f"Arquivo ZIP corrompido em: {bad}")
                return result

            # 2. Verificar arquivos obrigatórios
            names = zf.namelist()
            required = [
                "[Content_Types].xml",
                "word/document.xml",
            ]
            for req in required:
                if req not in names:
                    result["valid"] = False
                    result["errors"].append(f"Arquivo obrigatório ausente: {req}")

            # 3. Validar XML de document.xml
            if "word/document.xml" in names:
                try:
                    content = zf.read("word/document.xml")
                    root = ET.fromstring(content)

                    # Verificar se <w:body> existe
                    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
                    body = root.find(".//w:body", ns)
                    if body is None:
                        result["valid"] = False
                        result["errors"].append("<w:body> não encontrado em document.xml")
                    else:
                        # Verificar filhos diretos de body (devem ser w:p, w:tbl, w:sectPr)
                        allowed_tags = {
                            "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}p",
                            "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}tbl",
                            "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}sectPr",
                            "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}sdt",
                            "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}bookmarkStart",
                            "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}bookmarkEnd",
                        }
                        for child in body:
                            if child.tag not in allowed_tags:
                                result["valid"] = False
                                result["errors"].append(
                                    f"Elemento inválido como filho direto de <w:body>: {child.tag}"
                                )
                except ET.ParseError as e:
                    result["valid"] = False
                    result["errors"].append(f"XML malformado em document.xml: {e}")

            # 4. Validar header/footer se existirem
            for xml_file in names:
                if xml_file.startswith("word/") and xml_file.endswith(".xml"):
                    try:
                        ET.fromstring(zf.read(xml_file))
                    except ET.ParseError as e:
                        result["valid"] = False
                        result["errors"].append(f"XML malformado em {xml_file}: {e}")

            # 5. Verificar se há imagens referenciadas
            if "word/_rels/document.xml.rels" in names:
                rels = ET.fromstring(zf.read("word/_rels/document.xml.rels"))
                for rel in rels:
                    target = rel.get("Target", "")
                    if target.startswith("media/"):
                        media_path = f"word/{target}"
                        if media_path not in names:
                            result["warnings"].append(f"Imagem referenciada ausente: {media_path}")

    except zipfile.BadZipFile:
        result["valid"] = False
        result["errors"].append("Arquivo não é um ZIP válido")
    except Exception as e:
        result["valid"] = False
        result["errors"].append(f"Erro inesperado: {e}")

    return result


def main():
    if len(sys.argv) < 2:
        print("Uso: python validate.py <arquivo.docx> [arquivo2.docx ...]")
        print("     python validate.py <diretório>  (valida todos .docx no diretório)")
        sys.exit(1)

    targets = []
    for arg in sys.argv[1:]:
        p = Path(arg)
        if p.is_dir():
            targets.extend(sorted(p.glob("*.docx")))
        else:
            targets.append(p)

    if not targets:
        print("Nenhum arquivo .docx encontrado.")
        sys.exit(1)

    total = len(targets)
    valid_count = 0
    invalid_count = 0

    for t in targets:
        result = validate_docx(str(t))
        status = "✓" if result["valid"] else "✗"
        print(f"  {status} {t.name}")

        if result["valid"]:
            valid_count += 1
        else:
            invalid_count += 1
            for err in result["errors"]:
                print(f"      ERRO: {err}")

        for warn in result.get("warnings", []):
            print(f"      AVISO: {warn}")

    print(f"\nResultado: {valid_count}/{total} válidos", end="")
    if invalid_count:
        print(f" | {invalid_count} com erros")
    else:
        print(" — Todos OK!")

    sys.exit(0 if invalid_count == 0 else 1)


if __name__ == "__main__":
    main()
