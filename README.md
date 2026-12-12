# Fusion Nexus — Autodesk Fusion Curriculum & AEMS RC Catamaran Capstone

An interactive, zero-build Autodesk Fusion learning handbook, 8-assignment PDF workbook repository, and CAD parameter workbench built in the style of [ECE Nexus](https://github.com/AnthonyOliveFIU/ece-nexus) using Autodesk Fusion's studio light & viewport dark palette.

## What's Inside

- **8 Progressive Modules (24 Interactive Units):**
  1. `SKT` — Parametric 2D Sketching (`assignments/01-sketching.pdf`)
  2. `SLD` — Solid & Feature Modeling (`assignments/02-solid-modeling.pdf`)
  3. `ASM` — Assemblies, Joints & Hardware (`assignments/03-assemblies-joints.pdf`)
  4. `SRF` — Surfacing & Waterproof Enclosures (`assignments/04-surfacing-enclosures.pdf`)
  5. `PCB` — ECAD/MCAD & Custom PCB Integration (`assignments/05-pcb-integration.pdf`)
  6. `MFG` — Engineering Drawings, Tolerances & 3D Printing (`assignments/06-drawings-manufacturing.pdf`)
  7. `CAT1` — Capstone I: Twin Hulls, Bridge & Sealed Motor Pods (`assignments/07-catamaran-hulls-motors.pdf`)
  8. `CAT2` — Capstone II: Elevated GPS/LoRa Mast, Sensors & Inter-Container Wiring (`assignments/08-catamaran-sensors-wiring.pdf`)
- **Interactive Web Workbench (`index.html`, `app.js`):**
  - Tool & shortcut tables, `Ctrl+K` / `/` global search, Nano Banana technical diagrams (`assets/figures/`), interactive CAD calculation drills, unit knowledge checks, autosaved notes, JSON/Sync-link persistence, and Dark/Light Fusion theme toggle.
- **AEMS Catamaran Co-Design Spec:**
  - Grounded in `AnthonyOliveFIU/SeniorProject` (`ESP32-S3-N16R8`, custom `80×100 mm` carrier PCB, `E22-900T22D` 915 MHz LoRa, `NEO-M8N` GPS, dual motors + `TB6612FNG`, `DS18B20`, `DHT11`, `MQ135`).
  - Exports a ready-to-import Fusion 360 **Change Parameters CSV** (`aems_catamaran_fusion_parameters.csv`).

## Running Locally

- Double-click `launch.bat` or open `index.html` directly in any modern browser, or serve locally:
  ```bash
  python -m http.server 8080
  ```
- To regenerate all 8 PDF assignments after editing `data/*.js`:
  ```bash
  python scripts/build_pdfs.py
  ```
