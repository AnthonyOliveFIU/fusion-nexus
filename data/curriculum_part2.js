window.FUSION_MODULES = window.FUSION_MODULES || [];

window.FUSION_MODULES.push(
  {
    id: "srf",
    code: "SRF",
    domain: "assemblies_surfaces",
    name: "Surfacing & Waterproof Enclosures",
    levelTrack: "Module 04 • Waterproofing",
    pdfFile: "assignments/04-surfacing-enclosures.pdf",
    pdfTitle: "Assignment 04: Surface Lofting, O-Ring Glands & Cable Bulkheads",
    figure: "assets/figures/fig04_oring_gland.png",
    figureCaption: "Fig 4.1 — IP67 lid lip-and-groove O-ring compression profile (left) and flat PG7 cable gland bulkhead boss on a curved shell (right).",
    description: "Build smooth watertight catamaran hulls using the Surface workspace (Loft, Patch, Trim, Stitch, Thicken), then engineer IP67-grade O-ring seals and PG7/M12 cable gland bulkheads.",
    units: [
      {
        id: "srf-01",
        code: "SRF-01",
        title: "Surface Patch, Loft, Trim, Stitch & Thicken",
        level: "Intermediate",
        summary: "Step outside the Solid tab into Fusion's orange Surface workspace to sculpt doubly-curved boat hulls that solid Extrude/Revolve cannot easily represent, then Stitch and Thicken them into watertight solids.",
        tip: "A green/orange open Surface body has zero thickness and cannot be 3D printed. You must Stitch all boundary edges until the Browser icon turns into a solid gray body (or Thicken inward).",
        tags: ["surface", "patch", "loft", "stitch", "thicken"],
        tools: [
          { name: "Surface Loft", path: "Surface > Create > Loft", shortcut: "Toolbar", purpose: "Skins smooth open curves (keel, chine, sheerline) into fair hydrodynamic hull panels." },
          { name: "Patch", path: "Surface > Create > Patch", shortcut: "Toolbar", purpose: "Closes planar or curved deck and transom openings with Tangent/G2 continuity." },
          { name: "Trim", path: "Surface > Modify > Trim", shortcut: "Toolbar", purpose: "Slices intersecting surface sheets cleanly along a split boundary." },
          { name: "Stitch", path: "Surface > Modify > Stitch", shortcut: "Toolbar", purpose: "Joins adjacent surface edges within tolerance (0.1 mm) into a watertight solid." },
          { name: "Thicken", path: "Surface > Create > Thicken", shortcut: "Toolbar", purpose: "Adds uniform printable wall thickness (e.g., 2.8 mm) inward from an open hull skin." }
        ],
        concepts: [
          "Surface edges turn green when stitched cleanly; red/yellow edge highlights indicate gaps exceeding Stitch tolerance.",
          "Inspect > Zebra Analysis and Curvature Comb reveal ripples or flat spots on hull curves before printing.",
          "Use Symmetric Mirror of a half-hull surface BEFORE Stitching so keel seams remain perfectly G1/G2 continuous."
        ],
        formulas: [
          {
            title: "Watertight Hull Shell Thickness Rule",
            expr: "t_hull = N_walls * 0.42 mm  (target 2.4–3.2 mm for PETG/ASA hulls)",
            note: "Thin inward (negative offset) so outer hydrodynamic hull dimensions remain exact."
          }
        ],
        interactiveTask: {
          title: "Lab 4.1 — Half-Hull Surface Loft & Watertight Stitch",
          goal: "Loft a 250 mm test hull section from 3 station splines + 1 keel guide rail, Mirror across the centerline, Patch the deck and transom, and Stitch into one solid.",
          steps: [
            "Sketch 3 transverse station profiles on YZ offset planes plus a centerline keel spline on XZ.",
            "Switch to Surface > Create > Loft using the keel spline as a Guide Rail.",
            "Mirror the half-hull surface body across XZ, then Patch the top deck and flat transom.",
            "Run Stitch across all 4 surfaces and verify the Browser displays a single gray Solid Body."
          ],
          verify: "Run Inspect > Zebra Analysis on the stitched hull and confirm smooth continuous stripes across the bow."
        }
      },
      {
        id: "srf-02",
        code: "SRF-02",
        title: "Lip-and-Groove & O-Ring Seal Compression Geometry",
        level: "Advanced",
        summary: "Design real IP67-style waterproof lids for 3D-printed boxes using alignment lips, captive M3 perimeter bolts, and properly sized O-ring grooves engineered for 20–25% elastomer squeeze.",
        tip: "Never design an O-ring groove narrower than the O-ring cross-section—rubber is incompressible and needs horizontal void space in the groove to squish sideways when bolted shut.",
        tags: ["O-ring", "IP67", "waterproof", "compression", "lip and groove"],
        tools: [
          { name: "Offset (Sketch)", path: "Sketch > Modify > Offset", shortcut: "O", purpose: "Generates concentric inner/outer O-ring channel walls around any box perimeter." },
          { name: "Sweep / Thin Extrude", path: "Solid > Create > Extrude / Sweep", shortcut: "E / Toolbar", purpose: "Cuts rectangular O-ring glands into the top rim of a waterproof enclosure." },
          { name: "Rectangular Pattern", path: "Solid > Create > Rectangular Pattern", shortcut: "Toolbar", purpose: "Distributes M3 lid fastener bosses evenly every 35–45 mm to prevent gasket bowing." },
          { name: "Fillet (Groove Corners)", path: "Solid > Modify > Fillet", shortcut: "F", purpose: "Rounds sharp 90° path corners (R >= 3 * cord_d) so the O-ring lays smoothly without kinking." }
        ],
        concepts: [
          "Face-seal O-ring glands need 20–25% vertical compression (squeeze) and ~70–80% groove fill so the lid closes metal-to-plastic / plastic-to-plastic flush.",
          "For a standard 3.0 mm cord silicone/Buna-N O-ring: Groove Depth ≈ 2.25 mm (25% squeeze), Groove Width ≈ 4.0 mm.",
          "Place perimeter M3 screws OUTSIDE the O-ring seal line (or in isolated dry bosses) so water cannot wick down screw threads into the PCB cavity."
        ],
        formulas: [
          {
            title: "Face-Seal O-Ring Groove Sizing (Target 25% Squeeze)",
            expr: "d_groove = 0.75 * d_cord;   w_groove = 1.33 * d_cord;   L_path ≈ pi * D_oring_ID",
            note: "Example for d_cord = 3.0 mm: d_groove = 2.25 mm, w_groove = 4.0 mm. Keep corner radii >= 9 mm."
          }
        ],
        interactiveTask: {
          title: "Lab 4.2 — 120 × 100 mm O-Ring Sealed Test Box",
          goal: "Model a waterproof junction box bottom and mating lid using a 3.0 mm cord O-ring groove, 6× external M3 heat-set bosses, and a 1.5 mm alignment lip.",
          steps: [
            "Model a 120 × 100 × 45 mm box with a 7.5 mm top flange rim.",
            "Cut a concentric 4.0 mm wide × 2.25 mm deep O-ring groove with R = 10 mm corners.",
            "Add 6 external M3 heat-set bosses (Ø 4.0 mm bore) outside the O-ring perimeter.",
            "Model a matching lid with a 1.5 mm inner alignment lip (0.25 mm clearance) and verify O-ring squeeze in Section Analysis."
          ],
          verify: "Measure the compressed O-ring cavity height in Section Analysis: exactly 2.25 mm (25% squeeze on a 3.0 mm cord)."
        }
      },
      {
        id: "srf-03",
        code: "SRF-03",
        title: "PG7 / M12 Cable Gland Bulkheads & Bosses",
        level: "Advanced",
        summary: "Pass power, motor, and DS18B20 probe wires safely between waterproof containers by creating flat bulkhead bosses perpendicular to curved hull/box walls sized for real PG7 and M12 cable glands.",
        tip: "Never drill a cable gland through a curved surface! The rubber bulkhead washer needs a flat circular landing pad (>= Ø 22 mm for PG7) to seal reliably.",
        tags: ["PG7", "M12", "cable gland", "bulkhead", "waterproof wiring"],
        tools: [
          { name: "Plane Tangent to Face", path: "Construct > Plane Tangent to Face at Point", shortcut: "Toolbar", purpose: "Creates a flat sketch plane on curved hulls or round motor pods for cable gland bosses." },
          { name: "Extrude (To Object)", path: "Solid > Create > Extrude", shortcut: "E", purpose: "Extrudes a flat circular bulkhead landing pad that blends cleanly into curved walls." },
          { name: "Hole (Clearance)", path: "Solid > Create > Hole", shortcut: "H", purpose: "Cuts exact PG7 (Ø 12.7 mm) or M12 (Ø 12.2 mm) pass-through bores." },
          { name: "Measure", path: "Inspect > Measure", shortcut: "I", purpose: "Checks internal wrench/locknut clearance behind the bulkhead wall." }
        ],
        concepts: [
          "A PG7 cable gland seals 3.0–6.5 mm cables, requires a Ø 12.5–12.8 mm mounting hole, and needs a Ø 22 mm flat exterior pad + Ø 22 mm interior locknut clearance.",
          "Leave at least 3.5 mm flat wall thickness (or recessed hex pocket) so the gland threads engage cleanly without bottoming out.",
          "Orient cable glands downward or horizontally with a drip loop—avoid top-facing glands where standing water pools around the nut."
        ],
        formulas: [
          {
            title: "PG7 & M12 Bulkhead Clearances",
            expr: "PG7: d_hole = 12.7 mm, pad_OD >= 22 mm | M12: d_hole = 12.2 mm, pad_OD >= 20 mm",
            note: "Verify inside wall clearance >= 12 mm from PCB edges or internal ribs so the locknut turns freely."
          }
        ],
        interactiveTask: {
          title: "Lab 4.3 — Dual PG7 Bulkhead Boss on Curved Motor Pod",
          goal: "Add a flat PG7 cable-gland bulkhead boss onto a Ø 42 mm cylindrical motor pod body, angled 30° upward toward the catamaran deck, with verified internal locknut clearance.",
          steps: [
            "Model a Ø 42 mm × 90 mm hollow cylinder (wall_t = 3.0 mm).",
            "Construct a Plane at Angle / Tangent Plane 30° from vertical along the top rear.",
            "Extrude a Ø 24 mm flat boss using Extent = To Object (outer pod wall), then cut a Ø 12.7 mm PG7 bore.",
            "Spot-face the interior wall flat around the hole so a PG7 locknut seats flush."
          ],
          verify: "Use Section Analysis through the gland axis and measure >= 3.0 mm uniform clamping thickness between outer pad and inner spot-face."
        }
      }
    ]
  },
  {
    id: "pcb",
    code: "PCB",
    domain: "ecad_fabrication",
    name: "ECAD/MCAD & Custom PCB Integration",
    levelTrack: "Module 05 • Hardware",
    pdfFile: "assignments/05-pcb-integration.pdf",
    pdfTitle: "Assignment 05: Custom PCB Integration, Keepouts & Standoffs",
    figure: "assets/figures/fig05_pcb_enclosure.png",
    figureCaption: "Fig 5.1 — 80×100 mm AEMS carrier PCB mounted on M3 standoffs inside an IP67 box with keepout zones, USB-C port, and SMA bulkhead clearance.",
    description: "Bridge electrical and mechanical CAD by importing your custom 80×100 mm AEMS carrier PCB STEP model, building M3 standoff bosses, enforcing component keepouts, and adding port/thermal cutouts.",
    units: [
      {
        id: "pcb-01",
        code: "PCB-01",
        title: "STEP / Fusion Electronics Board Import & Coordinate Alignment",
        level: "Intermediate",
        summary: "Bring your custom PCB (from KiCad STEP export or Fusion Electronics) into the enclosure assembly as a Linked/Reference Component so mechanical mounting holes lock parametrically to ECAD pads.",
        tip: "Set your KiCad or Fusion Electronics origin at the bottom-left mounting hole or board center before exporting STEP—never eye-ball PCB alignment inside an enclosure.",
        tags: ["ECAD", "MCAD", "STEP", "KiCad", "PCB import"],
        tools: [
          { name: "Insert Derive / Upload STEP", path: "File > Open / Insert into Current Design", shortcut: "Data Panel", purpose: "Inserts a STEP PCB assembly as a single reference component that updates cleanly on board rev changes." },
          { name: "Project (Sketch)", path: "Sketch > Create > Project", shortcut: "P", purpose: "Projects the 4× PCB mounting hole circles directly onto the enclosure floor sketch." },
          { name: "Joint (PCB to Standoff)", path: "Assemble > Joint", shortcut: "J", purpose: "Mates the bottom copper face of one PCB hole to the top face of Standoff #1." },
          { name: "Replace Component", path: "Browser > Right-Click > Replace Component", shortcut: "Context Menu", purpose: "Swaps Rev A PCB STEP for Rev B while preserving standoff joints if origin matches." }
        ],
        concepts: [
          "Never 'Break Link' on an imported PCB unless necessary—keeping a linked reference component lets Rev B updates flow seamlessly.",
          "Include 3D tall components (ESP32-S3, E22-900T22D shield, screw terminals, electrolytic caps) in your STEP export so Fusion catches vertical lid clashes.",
          "Standard FR4 board thickness is 1.6 mm; model standoffs to raise the PCB 6–10 mm off the enclosure floor for bottom solder leads and airflow."
        ],
        formulas: [
          {
            title: "Minimum Enclosure Internal Height Budget",
            expr: "H_internal >= h_standoff + 1.6 mm (FR4) + h_tallest_part + 4.0 mm (wire/lid margin)",
            note: "For ESP32-S3 + pin headers + Dupont/JST plugs, plan h_tallest_part ≈ 22–28 mm."
          }
        ],
        interactiveTask: {
          title: "Lab 5.1 — Mock 80 × 100 mm AEMS Carrier PCB Assembly",
          goal: "Build a parametric 80 × 100 × 1.6 mm reference PCB component representing the AEMS carrier board (four Ø 3.2 mm M3 corners at 4 mm inset, ESP32-S3 block, E22 LoRa block, and screw terminals).",
          steps: [
            "Create a New Component named AEMS_Carrier_PCB_v1.",
            "Sketch 80 × 100 mm with 4× Ø 3.2 mm corner holes inset 4.0 mm from each edge (72 × 92 mm hole pitch).",
            "Extrude 1.6 mm, then add representative component blocks (ESP32-S3 25×52×14 mm, E22-900T22D 21×36×6 mm, 6-pos screw terminal 30×10×12 mm).",
            "Save it cleanly as a reusable sub-assembly component."
          ],
          verify: "Measure the hole pitch with I (Measure): 72.00 mm × 92.00 mm center-to-center."
        }
      },
      {
        id: "pcb-02",
        code: "PCB-02",
        title: "M3 Standoffs, Component Keepouts & Port Cutouts",
        level: "Advanced",
        summary: "Project mounting holes from the PCB to build robust gusseted M3 standoffs, check tall header/terminal keepouts, and cut watertight external interfaces for SMA RF bulkheads and maintenance USB-C.",
        tip: "Always add 4 radial ribs (gussets) or a filleted base collar around tall (>10 mm) plastic standoffs so tightening M3 screws never snaps the boss off the box floor.",
        tags: ["standoffs", "keepout", "SMA", "USB-C", "cutouts"],
        tools: [
          { name: "Extrude (Bosses)", path: "Solid > Create > Extrude", shortcut: "E", purpose: "Builds Ø 8.5 mm standoff towers up to the PCB underside height." },
          { name: "Rib / Chamfer Base", path: "Solid > Create > Rib", shortcut: "Toolbar", purpose: "Adds 1.6 mm gussets connecting standoffs to nearby enclosure walls." },
          { name: "Interference", path: "Inspect > Interference", shortcut: "Toolbar", purpose: "Verifies zero clash between PCB components, lid ribs, and side cable glands." },
          { name: "Offset Face (Press Pull)", path: "Solid > Modify > Press Pull", shortcut: "Q", purpose: "Adds +0.3 mm radial clearance around SMA bulkhead (Ø 6.5 mm) or USB-C plug boots." }
        ],
        concepts: [
          "Keep a 5.0 mm radial copper/component keepout ring around every PCB M3 mounting hole so screw heads and nylon washers never short traces.",
          "SMA bulkhead connectors (for the E22-900T22D 915 MHz antenna) use a Ø 6.35–6.5 mm D-hole with flat anti-rotation key and max panel thickness ~4.0 mm.",
          "Leave at least 25 mm of straight clearance behind screw terminals so stripped 18–22 AWG motor/power wires bend smoothly without stressing solder joints."
        ],
        formulas: [
          {
            title: "Standoff Boss Sizing & SMA Panel Limit",
            expr: "OD_standoff = 8.5 mm (for Ø 4.0 mm M3 heat-set);  t_SMA_wall <= 3.5 mm",
            note: "Spot-face thick enclosure walls down to 3.0 mm locally where an SMA bulkhead mounts so the nut threads cleanly."
          }
        ],
        interactiveTask: {
          title: "Lab 5.2 — Enclosure Standoff & SMA/USB Cutout Integration",
          goal: "Mount AEMS_Carrier_PCB_v1 inside the Lab 4.2 waterproof box on 8 mm M3 standoffs, add a spot-faced Ø 6.5 mm SMA bulkhead port, and verify 0 interferences.",
          steps: [
            "Insert AEMS_Carrier_PCB_v1 into the box assembly and position it 8.0 mm above the inner floor via Joint + Z-offset.",
            "Activate the Box body, Project the 4 PCB mounting holes onto the inner floor, and Extrude Ø 8.5 mm standoffs (8.0 mm tall) with Ø 4.0 mm heat-set bores.",
            "Add a Ø 6.5 mm SMA bulkhead hole on the rear wall with an interior spot-face thinning the local wall to 3.0 mm.",
            "Run Inspect > Interference with the lid closed."
          ],
          verify: "Confirm Section Analysis shows the PCB resting flat on all 4 standoffs with >= 6 mm clearance above the tallest component."
        }
      },
      {
        id: "pcb-03",
        code: "PCB-03",
        title: "AEMS 80×100 mm Carrier PCB Sled & Thermal/Heater Relief",
        level: "Advanced",
        summary: "Design a removable sliding electronics sled so the entire AEMS PCB + battery harness lifts out of the waterproof boat box for bench flashing, while isolating the warm MQ135 heater (~150 mA) inside an external breather pocket.",
        tip: "Never trap an MQ135 gas sensor or high-current TB6612 motor driver inside a sealed dead-air box—isolate the MQ135/DHT11 in an external baffled breather chamber and keep motor drivers cool.",
        tags: ["sled", "removable tray", "MQ135", "thermal", "AEMS"],
        tools: [
          { name: "Thin Extrude", path: "Solid > Create > Extrude (Thin)", shortcut: "E", purpose: "Creates slide-in guide rails along the inner walls of the waterproof box." },
          { name: "Combine (Cut)", path: "Solid > Modify > Combine", shortcut: "Toolbar", purpose: "Uses tool bodies to carve exact rail slots with 0.25 mm sliding clearance." },
          { name: "Draft", path: "Solid > Modify > Draft", shortcut: "Toolbar", purpose: "Adds 1.5° taper on removable sled rails so prints never bind." }
        ],
        concepts: [
          "A removable PCB sled mounted on 2–4 captive thumbscrews lets you pull the electronics out at the lake without unscrewing boat hull bolts.",
          "Include dedicated zip-tie anchor slots (4 × 2 mm) directly on the PCB sled for strain-relieving GPS, E22 coax pigtail, and sensor harnesses.",
          "Separate the MQ135 (heated ~150 mA) + DHT11 outside the main sealed electronics volume via a waterproof pass-through header so sensor readings reflect ambient air, not box heat."
        ],
        formulas: [
          {
            title: "Sliding Rail Fit Clearance (FDM PETG)",
            expr: "slot_width = rail_thickness + 2 * 0.25 mm = rail_thickness + 0.50 mm",
            note: "0.25 mm clearance per side glides smoothly off a calibrated 0.4 mm nozzle printer without rattling."
          }
        ],
        interactiveTask: {
          title: "Lab 5.3 — Removable AEMS PCB Sled with Strain Relief",
          goal: "Model a 3.0 mm thick removable sled for AEMS_Carrier_PCB_v1 featuring 4 standoffs, 3 zip-tie strain-relief bridges, and 0.25 mm rail clearance inside the box.",
          steps: [
            "Create Component PCB_Sled sized 86 × 108 × 3.0 mm with 4 integrated M3 standoffs.",
            "Cut three 5 × 2.2 mm zip-tie slot pairs along the wire exit edge.",
            "Model matching 3.5 mm tall guide rails inside the box with 0.25 mm per-side clearance.",
            "Verify smooth assembly with a Slider Joint limited to 0–60 mm travel."
          ],
          verify: "Animate the Slider Joint to slide the PCB sled vertically out of the box and confirm zero mesh collisions along the path."
        }
      }
    ]
  },
  {
    id: "mfg",
    code: "MFG",
    domain: "ecad_fabrication",
    name: "Drawings, Tolerances & 3D Printing",
    levelTrack: "Module 06 • Fabrication",
    pdfFile: "assignments/06-drawings-manufacturing.pdf",
    pdfTitle: "Assignment 06: 2D Drawings, FDM Tolerances & Print Prep",
    figure: "assets/figures/fig06_drawing_tolerances.png",
    figureCaption: "Fig 6.1 — Orthographic + Section A-A engineering shop drawing specifying M3 clearance (Ø 3.20 ±0.10 mm), heat-set boss sizing, and optimal FDM layer orientation.",
    description: "Communicate designs unambiguously via 2D engineering drawings, apply real FDM 3D-printing hole tolerances and anisotropic layer-strength rules, and export clean STEP/3MF manufacturing files.",
    units: [
      {
        id: "mfg-01",
        code: "MFG-01",
        title: "2D Orthographic, Section & Detail Engineering Drawings",
        level: "Intermediate",
        summary: "Generate ASME/ISO-style 2D shop drawings directly from your 3D Fusion assembly—complete with orthographic projections, Section A-A cutaways, hole callouts, and an automated Parts List (BOM).",
        tip: "Set your Base View to 'First' or 'Third Angle' consistently (Third Angle is standard in the US) and hide tangent edges or show 'Shortened' tangent lines for cleaner prints.",
        tags: ["drawing", "orthographic", "section view", "BOM", "title block"],
        tools: [
          { name: "Drawing from Design", path: "Design > File > Drawing > From Design", shortcut: "Toolbar", purpose: "Opens Fusion's 2D Drawing workspace linked associatively to your 3D model." },
          { name: "Projected View", path: "Drawing > Create > Projected View", shortcut: "Toolbar", purpose: "Generates aligned Top, Side, and Isometric views from one Base View." },
          { name: "Section View", path: "Drawing > Create > Section View", shortcut: "Toolbar", purpose: "Cuts through internal features (O-ring grooves, shaft bores) to dimension hidden geometry." },
          { name: "Table / Parts List", path: "Drawing > Tables > Table", shortcut: "Toolbar", purpose: "Auto-populates component item numbers, quantities, and descriptions into a BOM table." }
        ],
        concepts: [
          "Never dimension to hidden dashed lines—create a Section View instead so every dimension attaches to solid visible edges.",
          "Include overall envelope dimensions (L × W × H), critical mounting hole pitches, and tolerance callouts on every printable drawing.",
          "Drawings stay associatively linked: editing a 3D parameter triggers a one-click yellow chain-link update in the 2D Drawing."
        ],
        formulas: [
          {
            title: "Standard Drawing Title Block Essentials",
            expr: "Part Name | Rev | Units (mm) | Projection (3rd Angle) | Material (PETG/ASA) | General Tol (±0.2 mm)",
            note: "Every shop drawing for Senior Design documentation should include all 6 fields."
          }
        ],
        interactiveTask: {
          title: "Lab 6.1 — Shop Drawing of the Motor Pod Bulkhead",
          goal: "Produce a clean A4/Letter 2D Drawing containing Front, Top, Isometric, and Section A-A views of your motor pod bulkhead with fully dimensioned bolt circle and bore tolerances.",
          steps: [
            "Open File > Drawing > From Design on your motor pod component (ASME, mm, Letter/A4).",
            "Place Base View, Projected Top/Iso views, and a Section View A-A cutting through the center bore and O-ring/gland seat.",
            "Add Center Marks on all holes, Centerlines on axes, and Dimension critical pitches + tolerances.",
            "Export as PDF and verify line weights are crisp."
          ],
          verify: "Check that zero dimensions attach to hidden dashed lines and the title block states units + tolerance."
        }
      },
      {
        id: "mfg-02",
        code: "MFG-02",
        title: "FDM Fit Clearances, Tolerances & Layer Orientation",
        level: "Intermediate",
        summary: "Account for 3D-printed thermal shrinkage, horizontal hole ovality, and weak Z-layer adhesion so printed parts bolt together cleanly on the first print without drilling or cracking.",
        tip: "A 3D print is weakest along its Z-layer lines (delamination). Orient brackets and motor mounts so bending and shear forces run ALONG the X-Y extrusion lines, never pulling layers apart.",
        tags: ["tolerances", "FDM", "PETG", "ASA", "anisotropy"],
        tools: [
          { name: "Press Pull", path: "Solid > Modify > Press Pull", shortcut: "Q", purpose: "Quickly dials mating clearances (+0.20 mm sliding, +0.10 mm snug) on existing solids." },
          { name: "Chamfer (Teardrop/45°)", path: "Solid > Modify > Chamfer", shortcut: "Toolbar", purpose: "Eliminates 'elephant's foot' bottom-layer squish that shrinks first-layer holes." },
          { name: "Measure", path: "Inspect > Measure", shortcut: "I", purpose: "Verifies clearances between lid lips, PCB sleds, and stuffing-tube bores." }
        ],
        concepts: [
          "FDM holes printed vertically (Z-axis) usually come out 0.1–0.2 mm undersized; horizontal holes droop slightly at the top arch (use teardrop shapes or +0.25 mm).",
          "Material choice for boats: PLA softens in Florida sun (~55°C inside a black/clear box!) and absorbs moisture; use **PETG or ASA** for hulls, motor pods, and sun-exposed mounts.",
          "Always chamfer bottom outer edges by 0.6–0.8 mm so bed-leveling elephant's foot never prevents parts from seating flush."
        ],
        formulas: [
          {
            title: "FDM Fit Allowance Table (0.4 mm Nozzle, PETG/ASA)",
            expr: "Press Fit: +0.05 mm | Snug Fit: +0.15 mm | Sliding Fit: +0.25 mm | M3 Clearance: Ø 3.2–3.4 mm",
            note: "Always print a 20×20 mm test coupon with your target holes before committing to a 10-hour hull print."
          }
        ],
        interactiveTask: {
          title: "Lab 6.2 — 5-Hole FDM Tolerance Test Coupon",
          goal: "Design a quick 15-minute printable tolerance gauge containing M3 clearance (3.1, 3.2, 3.4 mm), M3 heat-set (3.9, 4.0, 4.1 mm), and sliding slot pockets (0.15, 0.25, 0.35 mm).",
          steps: [
            "Sketch a 70 × 28 mm base with a 0.6 mm bottom chamfer and embossed text labels above each hole.",
            "Extrude 7.0 mm tall and add the 6 labeled holes + 3 mating slot bars.",
            "Verify embossed text height = 0.6 mm (3 layers at 0.2 mm layer height).",
            "Export as high-refinement 3MF."
          ],
          verify: "Verify minimum wall between adjacent test holes is >= 3.0 mm so slicer perimeters stay solid."
        }
      },
      {
        id: "mfg-03",
        code: "MFG-03",
        title: "Watertight Slicing Prep, STEP/3MF Export & Shop Drawing Lab",
        level: "Advanced",
        summary: "Export clean 3MF meshes (never coarse ASCII STL) for slicing, archive vendor-neutral STEP files alongside your GitHub repo, and configure print parameters for truly watertight RC hulls and enclosures.",
        tip: "Use File > Export > 3MF (or Right-Click Component > Save As Mesh > 3MF, Refinement: High) instead of STL—3MF stores exact millimeter units and smooth curves at a fraction of the file size.",
        tags: ["3MF", "STEP", "watertight", "export", "slicer"],
        tools: [
          { name: "Save As Mesh (3MF)", path: "Browser > Right-Click Component > Save As Mesh", shortcut: "Context Menu", purpose: "Exports clean millimeter-unit 3MF meshes with controllable angular/chord deviation." },
          { name: "Export STEP", path: "File > Export > STEP (*.stp)", shortcut: "Ctrl+E", purpose: "Creates neutral, editable B-rep CAD files suitable for version control in GitHub and sharing." },
          { name: "Center of Mass", path: "Inspect > Center of Mass", shortcut: "Toolbar", purpose: "Displays exact CG coordinates when materials (PETG, Brass, LiPo/NiMH, FR4) are assigned." }
        ],
        concepts: [
          "To make PETG hulls watertight off an FDM printer: use 4–6 perimeters, 0%–15% gyroid infill (never 100% heavy infill unless ballast), staggered seams (not aligned seam leaks), and slight extrusion multiplier +2%.",
          "Apply epoxy/XTC-3D or polyurethane marine spar varnish over printed hulls/pods to seal micro-porosity permanently.",
          "Always commit STEP exports (`.step`) + 2D PDF drawings into `SeniorProject/hardware/cad/` rather than binary screenshots alone."
        ],
        formulas: [
          {
            title: "Mesh Chord Deviation for Smooth Curves",
            expr: "Surface Deviation <= 0.01 mm;  Normal Deviation <= 5 deg (High 3MF Preset)",
            note: "Prevents visible flat facets on curved boat hulls and O-ring grooves."
          }
        ],
        interactiveTask: {
          title: "Lab 6.3 — Archival Export & Mass-Property Audit",
          goal: "Assign accurate Physical Materials (PETG, Aluminum, Brass, FR4) to your Module 5 PCB Enclosure assembly, toggle Inspect > Center of Mass, and export both 3MF and STEP deliverables.",
          steps: [
            "Right-click each Component > Physical Material and assign realistic densities.",
            "Enable Inspect > Center of Mass and record X, Y, Z coordinates + total mass (grams).",
            "Export the printable enclosure as High-Refinement 3MF and the full assembly as STEP.",
            "Confirm the STEP re-imports cleanly into a blank Fusion tab with intact Component hierarchy."
          ],
          verify: "Compare re-imported STEP component count and total mass against the original assembly."
        }
      }
    ]
  }
);
