# /// script
# dependencies = ["openpyxl"]
# ///
"""Génère kahoot_el_salvador.xlsx au format du modèle d'import Kahoot
(Créer → Ajouter une question → Importer une feuille de calcul).
Limites retenues (les plus strictes publiées) : question ≤ 95 caractères, réponse ≤ 60,
temps ∈ {5,10,20,30,60,90,120}. Règle du quiz : la bonne réponse n'est jamais la plus longue."""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

# (question, [réponse 1..4], n° de la bonne réponse (1-4), temps en s, dans_la_diapo)
QUIZ = [
    ("¿Qué día el bitcoin se convierte en moneda oficial en El Salvador?",
     ["1 de enero de 2001", "7 de septiembre de 2021", "25 de diciembre de 2023, en Navidad", "1 de abril de 2025"],
     2, 20, True),
    ("¿Cuánto regala el gobierno a quien descarga la Chivo Wallet?",
     ["30 dólares", "Un bitcoin entero", "Una pupusa gratis cada semana", "Nada, la aplicación es de pago"],
     1, 20, True),
    ("¿Qué es la « Bitcoin City » hoy, en 2026?",
     ["Una ciudad que nunca se construyó", "La capital del país", "Un parque de atracciones al lado del volcán", "Un videojuego oficial del gobierno"],
     1, 20, True),
    ("¿Cuánto vale más o menos 1 bitcoin hoy?",
     ["Unos 6.500 dólares", "Unos 65.000 dólares", "Unos 650.000 dólares", "Exactamente 1 dólar, por ley"],
     2, 20, False),
    ("¿Cómo se llama la comida típica de El Salvador?",
     ["La pupusa", "La paella valenciana", "El croissant", "El sushi de frijoles"],
     1, 20, False),
    ("¿Quién inventó el bitcoin?",
     ["Elon Musk", "Satoshi Nakamoto", "Nayib Bukele en persona", "Un banco central de Europa"],
     2, 20, False),
    ("Desde 2025, ¿cuál es la única moneda oficial de El Salvador?",
     ["El euro", "El dólar", "El colón salvadoreño", "El peso mexicano"],
     2, 20, True),
    ("Moncef también presentó El Salvador. ¿Cuál era su tema?",
     ["El fútbol", "La educación", "La cocina", "Los volcanes y la geografía"],
     2, 30, False),
]

KAHOOT_LIMITS = {"q": 95, "a": 60, "times": {5, 10, 20, 30, 60, 90, 120}}


def check(quiz):
    assert len(quiz) == 8, "il faut 8 questions"
    outside = sum(1 for *_, in_deck in quiz if not in_deck)
    assert outside >= 3, f"{outside} question(s) hors diapo, il en faut au moins 3"
    for i, (q, answers, ok, t, _) in enumerate(quiz, 1):
        assert len(q) <= KAHOOT_LIMITS["q"], f"Q{i}: question trop longue ({len(q)})"
        assert len(answers) == 4 and 1 <= ok <= 4, f"Q{i}: 4 réponses et une bonne"
        assert all(len(a) <= KAHOOT_LIMITS["a"] for a in answers), f"Q{i}: réponse > {KAHOOT_LIMITS['a']} caractères"
        assert t in KAHOOT_LIMITS["times"], f"Q{i}: temps {t}s refusé par Kahoot"
        good = len(answers[ok - 1])
        longest = max(len(a) for a in answers)
        assert good < longest, f"Q{i}: la bonne réponse est (ex aequo) la plus longue"
        assert not any(w in a.lower() for a in answers for w in ("tecnolog", "inteligencia artificial", " ia")) or i != 8, \
            "Q8: pas de réponse technologie / IA"


def build(quiz, out: Path):
    wb = Workbook()
    ws = wb.active
    ws.title = "Kahoot"
    # mise en page du modèle officiel : titres en ligne 8, questions à partir de la ligne 9, colonnes B→H
    ws["B2"] = "Quiz: El Salvador y el Bitcoin"
    ws["B2"].font = Font(bold=True, size=14)
    ws["B4"] = "Importer dans Kahoot : Créer → Ajouter une question → Importer une feuille de calcul."
    head = ["Question - max 95 characters", "Answer 1 - max 60 characters", "Answer 2 - max 60 characters",
            "Answer 3 - max 60 characters", "Answer 4 - max 60 characters",
            "Time limit (sec) – 5, 10, 20, 30, 60, 90 or 120 secs", "Correct answer(s) - choose at least one"]
    fill = PatternFill("solid", fgColor="46178F")
    for c, h in enumerate(head, start=2):
        cell = ws.cell(row=8, column=c, value=h)
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = fill
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    ws.cell(row=8, column=1, value="").fill = fill
    for r, (q, answers, ok, t, _) in enumerate(quiz, start=9):
        ws.cell(row=r, column=1, value=r - 8)
        ws.cell(row=r, column=2, value=q)
        for k, a in enumerate(answers):
            ws.cell(row=r, column=3 + k, value=a)
        ws.cell(row=r, column=7, value=t)
        ws.cell(row=r, column=8, value=ok)
        for c in range(2, 9):
            ws.cell(row=r, column=c).alignment = Alignment(wrap_text=True, vertical="top")
    for col, w in zip("ABCDEFGH", (4, 46, 26, 26, 26, 26, 16, 16)):
        ws.column_dimensions[col].width = w
    ws.row_dimensions[8].height = 48
    wb.save(out)


if __name__ == "__main__":
    check(QUIZ)
    here = Path(__file__).parent
    build(QUIZ, here / "kahoot_el_salvador.xlsx")
    for i, (q, answers, ok, t, in_deck) in enumerate(QUIZ, 1):
        tag = "diapo" if in_deck else "HORS diapo"
        lens = [len(a) for a in answers]
        print(f"Q{i} [{tag}] {q}")
        for k, a in enumerate(answers, 1):
            print(f"   {'✔' if k == ok else ' '} {a}  ({len(a)})")
    print("OK : 8 questions,", sum(1 for *_, d in QUIZ if not d), "hors diapo, bonne réponse jamais la plus longue")
