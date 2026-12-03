"""Monta index.html a partir de src/template.html + src/casos.js. Uso: python3 src/build.py"""
import pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
t = (raiz / "src/template.html").read_text(encoding="utf-8")
c = (raiz / "src/casos.js").read_text(encoding="utf-8")
assert "/*__CASES__*/" in t
(raiz / "index.html").write_text(t.replace("/*__CASES__*/", c), encoding="utf-8")
print("index.html gerado")
