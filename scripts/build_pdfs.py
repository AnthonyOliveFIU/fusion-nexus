import html
import json
import os
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSIGNMENTS_DIR = ROOT / "assignments"
SCRIPTS_DIR = ROOT / "scripts"

CHROME_PATHS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]


def find_browser():
    for p in CHROME_PATHS:
        if os.path.exists(p):
            return p
    raise FileNotFoundError("Chrome or Edge executable not found for PDF generation.")


def load_curriculum():
    node_script = """
    global.window = {};
    require('./data/curriculum_part1.js');
    require('./data/curriculum_part2.js');
    require('./data/curriculum_part3.js');
    require('./data/interactive_drills.js');
    console.log(JSON.stringify({
      modules: window.FUSION_MODULES,
      quizzes: window.FUSION_QUIZZES,
      calcs: window.FUSION_CALC_DRILLS
    }));
    """
    res = subprocess.run(
        ["node", "-e", node_script],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


def esc(val):
    return html.escape(str(val if val is not None else ""))


def build_module_html(idx, mod, quizzes, calcs):
    fig_uri = (ROOT / mod["figure"]).resolve().as_uri()

    # Deduplicate tools across the module's units
    seen_tools = {}
    for u in mod["units"]:
        for t in u.get("tools", []):
            if t["name"] not in seen_tools:
                seen_tools[t["name"]] = t

    tools_rows = "\n".join(
        f"""
        <tr>
          <td><strong>{esc(t['name'])}</strong><br><span class="path">{esc(t['path'])}</span></td>
          <td><span class="kbd">{esc(t['shortcut'])}</span></td>
          <td>{esc(t['purpose'])}</td>
        </tr>
        """
        for t in seen_tools.values()
    )

    units_blocks = []
    answer_key_items = []

    for u in mod["units"]:
        uid = u["id"]
        concepts_html = "\n".join(
            f'<div class="check-row"><span class="box"></span><span>{esc(c)}</span></div>'
            for c in u.get("concepts", [])
        )
        formulas_html = "\n".join(
            f"""
            <div class="formula-box">
              <div class="f-title">{esc(f['title'])}</div>
              <div class="f-expr">{esc(f['expr'])}</div>
              <div class="f-note">{esc(f['note'])}</div>
            </div>
            """
            for f in u.get("formulas", [])
        )
        steps_html = "\n".join(
            f"<li>{esc(s)}</li>" for s in u.get("interactiveTask", {}).get("steps", [])
        )

        calc_html = ""
        if uid in calcs:
            c = calcs[uid]
            calc_html = f"""
            <div class="drill-box">
              <div class="drill-tag">INTERACTIVE PARAMETER DRILL · {esc(u['code'])}</div>
              <div class="drill-title">{esc(c['title'])}</div>
              <p>{esc(c['prompt'])}</p>
              <div class="fill-line">Your Calculated Value: ______________________ {esc(c['unit'])} &nbsp;&nbsp;|&nbsp;&nbsp; Verified in Fusion? [ &nbsp; ] Yes</div>
            </div>
            """
            answer_key_items.append(f"<li><strong>{esc(u['code'])} Calc:</strong> {esc(c['expected'])} {esc(c['unit'])} — {esc(c['hint'])}</li>")

        quiz_html = ""
        if uid in quizzes:
            q = quizzes[uid]
            letters = ["A", "B", "C", "D"]
            opts_html = "\n".join(
                f'<div class="q-opt"><span class="box"></span><strong>{letters[i]}.</strong> {esc(opt)}</div>'
                for i, opt in enumerate(q["options"])
            )
            quiz_html = f"""
            <div class="quiz-box">
              <div class="drill-tag">KNOWLEDGE CHECK · {esc(u['code'])}</div>
              <p class="q-stem">{esc(q['question'])}</p>
              {opts_html}
            </div>
            """
            answer_key_items.append(
                f"<li><strong>{esc(u['code'])} Quiz:</strong> Option {letters[q['answerIndex']]} — {esc(q['explanation'])}</li>"
            )

        units_blocks.append(
            f"""
            <section class="unit-section">
              <div class="unit-head">
                <span class="code-chip">{esc(u['code'])}</span>
                <span class="level-pill">{esc(u['level'])}</span>
                <h2>{esc(u['title'])}</h2>
              </div>
              <p class="summary">{esc(u['summary'])}</p>
              <div class="tip-box"><strong>Fusion Best Practice:</strong> {esc(u['tip'])}</div>
              {formulas_html}
              <div class="sub-label">Concept Mastery Checklist</div>
              <div class="check-grid">{concepts_html}</div>

              <div class="lab-card">
                <div class="lab-head">
                  <span class="lab-badge">HANDS-ON CAD TASK</span>
                  <strong>{esc(u['interactiveTask']['title'])}</strong>
                </div>
                <p class="lab-goal"><strong>Objective:</strong> {esc(u['interactiveTask']['goal'])}</p>
                <ol>{steps_html}</ol>
                <div class="verify-line"><strong>Acceptance Criteria:</strong> {esc(u['interactiveTask']['verify'])}</div>
                <div class="signoff-row">
                  <span>[ &nbsp; ] Timeline Clean (0 Red/Yellow Errors)</span>
                  <span>Inspect Value / Mass: ___________________</span>
                </div>
              </div>

              {calc_html}
              {quiz_html}
            </section>
            """
        )

    units_joined = "\n".join(units_blocks)
    answers_joined = "\n".join(answer_key_items)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>{esc(mod['pdfTitle'])}</title>
<style>
  @page {{
    size: Letter;
    margin: 0.55in 0.6in 0.6in 0.6in;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif;
    color: #17191c;
    font-size: 9.8pt;
    line-height: 1.45;
    margin: 0;
  }}
  .header {{
    border-bottom: 2.5px solid #e05a00;
    padding-bottom: 10px;
    margin-bottom: 14px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 14px;
  }}
  .kicker {{
    font-family: Consolas, monospace;
    font-size: 8pt;
    font-weight: 700;
    color: #c84b00;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }}
  h1 {{
    font-size: 16.5pt;
    margin: 3px 0 4px;
    letter-spacing: -0.02em;
  }}
  .desc {{
    margin: 0;
    color: #4b525e;
    font-size: 9.2pt;
  }}
  .meta-box {{
    text-align: right;
    font-family: Consolas, monospace;
    font-size: 8pt;
    color: #4b525e;
    flex-shrink: 0;
  }}
  .figure-wrap {{
    border: 1px solid #d5d9e0;
    border-radius: 8px;
    overflow: hidden;
    margin: 10px 0 14px;
    break-inside: avoid;
  }}
  .figure-wrap img {{
    display: block;
    width: 100%;
    max-height: 245px;
    object-fit: contain;
    background: #ffffff;
  }}
  .fig-cap {{
    background: #f4f6f8;
    border-top: 1px solid #e1e4ea;
    padding: 6px 10px;
    font-size: 8.3pt;
    color: #3f4550;
  }}
  .section-title {{
    font-size: 11pt;
    font-weight: 700;
    margin: 12px 0 6px;
    color: #17191c;
    border-left: 3px solid #e05a00;
    padding-left: 8px;
  }}
  table {{
    width: 100%;
    border-collapse: collapse;
    font-size: 8.6pt;
    margin-bottom: 14px;
  }}
  th, td {{
    border: 1px solid #dde1e7;
    padding: 5px 7px;
    text-align: left;
    vertical-align: top;
  }}
  th {{
    background: #f2f4f7;
    font-size: 7.8pt;
    text-transform: uppercase;
    color: #4b525e;
  }}
  .path {{
    font-size: 7.6pt;
    color: #5a616e;
    font-family: Consolas, monospace;
  }}
  .kbd {{
    font-family: Consolas, monospace;
    font-weight: 700;
    background: #f2f4f7;
    border: 1px solid #c9cfd8;
    border-radius: 4px;
    padding: 1px 5px;
    font-size: 8pt;
    white-space: nowrap;
  }}
  .unit-section {{
    margin-top: 14px;
    padding-top: 10px;
    border-top: 1px solid #d5d9e0;
  }}
  .unit-head {{
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 5px;
    break-after: avoid;
  }}
  .unit-head h2 {{
    font-size: 12pt;
    margin: 0;
  }}
  .code-chip {{
    font-family: Consolas, monospace;
    font-weight: 700;
    font-size: 8.2pt;
    background: #fff2e8;
    color: #c84b00;
    border: 1px solid #f7cfb0;
    border-radius: 4px;
    padding: 1px 6px;
  }}
  .level-pill {{
    font-family: Consolas, monospace;
    font-size: 7.8pt;
    background: #eef4fc;
    color: #006eaf;
    border-radius: 999px;
    padding: 1px 7px;
  }}
  .summary {{
    margin: 0 0 8px;
    color: #2f343d;
  }}
  .tip-box {{
    background: #ecf6fc;
    border: 1px solid #c5e2f5;
    border-radius: 6px;
    padding: 7px 10px;
    font-size: 8.8pt;
    margin-bottom: 8px;
    break-inside: avoid;
  }}
  .formula-box {{
    background: #f8f9fb;
    border: 1px solid #dde1e7;
    border-radius: 6px;
    padding: 6px 10px;
    margin-bottom: 8px;
    break-inside: avoid;
  }}
  .f-title {{ font-weight: 700; font-size: 8.4pt; }}
  .f-expr {{ font-family: Consolas, monospace; color: #c84b00; font-size: 8.6pt; margin: 2px 0; }}
  .f-note {{ font-size: 8pt; color: #5a616e; }}
  .sub-label {{
    font-size: 8.2pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #4b525e;
    margin: 6px 0 4px;
    break-after: avoid;
  }}
  .check-grid {{
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 8px;
  }}
  .check-row {{
    display: flex;
    align-items: flex-start;
    gap: 7px;
    font-size: 8.8pt;
    break-inside: avoid;
  }}
  .box {{
    display: inline-block;
    width: 11px;
    height: 11px;
    border: 1.2px solid #4b525e;
    border-radius: 2px;
    margin-top: 2px;
    flex-shrink: 0;
  }}
  .lab-card {{
    border: 1.2px solid #c84b00;
    background: #fffaf6;
    border-radius: 7px;
    padding: 9px 11px;
    margin: 8px 0;
    break-inside: avoid;
  }}
  .lab-head {{
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }}
  .lab-badge {{
    font-family: Consolas, monospace;
    font-size: 7.5pt;
    font-weight: 700;
    background: #e05a00;
    color: #ffffff;
    padding: 1px 6px;
    border-radius: 4px;
  }}
  .lab-goal {{ margin: 3px 0 5px; font-size: 8.8pt; }}
  .lab-card ol {{ margin: 4px 0 6px; padding-left: 18px; font-size: 8.7pt; }}
  .lab-card li {{ margin-bottom: 3px; }}
  .verify-line {{
    background: #eaf6ef;
    border-radius: 5px;
    padding: 5px 8px;
    font-size: 8.4pt;
    color: #0d5e34;
  }}
  .signoff-row {{
    margin-top: 7px;
    display: flex;
    justify-content: space-between;
    font-family: Consolas, monospace;
    font-size: 8.1pt;
    color: #3f4550;
  }}
  .drill-box, .quiz-box {{
    border: 1px solid #d5d9e0;
    border-radius: 6px;
    padding: 8px 10px;
    margin: 7px 0;
    background: #ffffff;
    break-inside: avoid;
  }}
  .drill-tag {{
    font-family: Consolas, monospace;
    font-size: 7.4pt;
    font-weight: 700;
    color: #006eaf;
    margin-bottom: 2px;
  }}
  .drill-title {{ font-weight: 700; font-size: 9pt; margin-bottom: 3px; }}
  .drill-box p, .q-stem {{ margin: 2px 0 5px; font-size: 8.7pt; }}
  .fill-line {{
    font-family: Consolas, monospace;
    font-size: 8.2pt;
    color: #17191c;
    margin-top: 5px;
  }}
  .q-opt {{
    display: flex;
    align-items: flex-start;
    gap: 6px;
    font-size: 8.5pt;
    margin-bottom: 3px;
  }}
  .answer-key {{
    margin-top: 16px;
    padding: 10px 12px;
    border: 1px dashed #9aa3b2;
    border-radius: 7px;
    background: #f8f9fb;
    font-size: 8.1pt;
    break-inside: avoid;
  }}
  .answer-key h3 {{
    margin: 0 0 5px;
    font-size: 9pt;
    text-transform: uppercase;
    color: #3f4550;
  }}
  .answer-key ul {{
    margin: 0;
    padding-left: 16px;
  }}
  .answer-key li {{
    margin-bottom: 3px;
  }}
</style>
</head>
<body>
  <header class="header">
    <div>
      <div class="kicker">Fusion Nexus · Assignment 0{idx + 1} · {esc(mod['levelTrack'])}</div>
      <h1>{esc(mod['pdfTitle'])}</h1>
      <p class="desc">{esc(mod['description'])}</p>
    </div>
    <div class="meta-box">
      Module: {esc(mod['code'])}<br>
      Labs: {len(mod['units'])}<br>
      AEMS Capstone Track
    </div>
  </header>

  <div class="figure-wrap">
    <img src="{esc(fig_uri)}" alt="{esc(mod['figureCaption'])}" />
    <div class="fig-cap"><strong>Technical Figure:</strong> {esc(mod['figureCaption'])}</div>
  </div>

  <div class="section-title">Fusion Tools &amp; Shortcuts Used in This Assignment</div>
  <table>
    <thead>
      <tr><th style="width:28%;">Tool &amp; Ribbon Path</th><th style="width:14%;">Shortcut</th><th>Engineering Purpose</th></tr>
    </thead>
    <tbody>
      {tools_rows}
    </tbody>
  </table>

  {units_joined}

  <section class="answer-key">
    <h3>Self-Check Verification Key (Attempt Drills &amp; Labs First)</h3>
    <ul>{answers_joined}</ul>
  </section>
</body>
</html>
"""


def main():
    ASSIGNMENTS_DIR.mkdir(parents=True, exist_ok=True)
    browser = find_browser()
    data = load_curriculum()
    modules = data["modules"]
    quizzes = data["quizzes"]
    calcs = data["calcs"]

    for idx, mod in enumerate(modules):
        pdf_path = ROOT / mod["pdfFile"]
        tmp_html = SCRIPTS_DIR / f"_tmp_{mod['id']}.html"
        tmp_html.write_text(build_module_html(idx, mod, quizzes, calcs), encoding="utf-8")

        cmd = [
            browser,
            "--headless",
            "--disable-gpu",
            "--no-sandbox",
            "--no-pdf-header-footer",
            f"--print-to-pdf={str(pdf_path)}",
            tmp_html.resolve().as_uri(),
        ]
        subprocess.run(cmd, check=True, capture_output=True)
        tmp_html.unlink(missing_ok=True)
        size_kb = pdf_path.stat().st_size / 1024.0
        print(f"Generated {mod['pdfFile']} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
