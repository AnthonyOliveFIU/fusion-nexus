window.FUSION_QUIZZES = {
  "skt-01": {
    question: "You finish drawing a motor bracket profile and notice two edges are still blue even though all lengths are dimensioned. What is the cleanest first fix?",
    options: [
      "Lock a key vertex or center point to the Origin (Coincident/Midpoint) or add missing Horizontal/Vertical constraints.",
      "Double-click every blue line and press Delete, then re-draw in 3D.",
      "Apply Fix/Unfix (padlock) to all blue lines so they turn green."
    ],
    answerIndex: 0,
    explanation: "Blue geometry means remaining degrees of freedom (usually position relative to the Origin or orientation). Anchoring to the Origin and applying geometric constraints keeps the sketch parametric; avoid Fix/Unfix (green) because it freezes edits."
  },
  "skt-02": {
    question: "You need four M3 mounting holes on a 25 mm circular bolt pattern to resize together when one hole changes from 3.2 mm to 3.4 mm. Which combination is best?",
    options: [
      "Dimension all four circles individually to 3.2 mm.",
      "Dimension one circle to 3.2 mm and apply the Equal (=) constraint to the other three.",
      "Use Construction Toggle (X) on the other three holes."
    ],
    answerIndex: 1,
    explanation: "Geometric Equal (=) constraints link all four diameters to one driving dimension without cluttering the sketch with duplicate numbers."
  },
  "skt-03": {
    question: "After using Trim (T) on overlapping flange arcs, half your sketch turns blue and your closed profile shading disappears. Why?",
    options: [
      "Trim broke a Coincident endpoint constraint or deleted a constraint-bearing segment.",
      "Fusion automatically hides closed shading after 5 minutes.",
      "You forgot to set Physical Material first."
    ],
    answerIndex: 0,
    explanation: "Trim can remove segments that carried constraints or leave a tiny gap at endpoints. Re-apply Coincident/Symmetric constraints and check endpoints for open gaps."
  },
  "sld-01": {
    question: "You want a standoff boss to always end flush against the underside of a sloped enclosure lid even if you later change lid height. Which Extrude Extent should you pick?",
    options: [
      "Distance with a manually typed number",
      "To Object (selecting the inner lid face)",
      "Two Sides with Symmetric enabled"
    ],
    answerIndex: 1,
    explanation: "Extent = To Object ties the extrusion parametrically to the target face so upstream height edits automatically adjust the boss."
  },
  "sld-02": {
    question: "Why should small edge Fillets and Chamfers generally go at the END of the Timeline rather than before Shell?",
    options: [
      "Filleting before Shell forces Fusion to offset tiny curved inner surfaces, often causing self-intersection failures.",
      "Fusion disables the Shell button whenever a Fillet exists.",
      "Fillets cannot be applied to Solid bodies."
    ],
    answerIndex: 0,
    explanation: "Follow Billet -> Hollow (Shell) -> Reinforce (Rib/Web) -> Dress (Fillet/Chamfer) so Shell operates cleanly on simple walls."
  },
  "sld-03": {
    question: "You model an M12 cable-gland nut using Create > Thread and export a 3MF for 3D printing, but the printed bore comes out completely smooth. What did you miss?",
    options: [
      "You forgot to check the 'Modeled' checkbox inside the Thread dialog.",
      "You used Revolve instead of Extrude.",
      "3MF files strip all cylindrical faces."
    ],
    answerIndex: 0,
    explanation: "By default, Fusion's Thread tool applies a fast visual decal texture. Checking 'Modeled' cuts physical 3D helical threads for printing."
  },
  "asm-01": {
    question: "According to Fusion Rule #1, when should you create a New Component for a physical part like a Motor Pod Cap?",
    options: [
      "Before creating its first sketch, and immediately activate it.",
      "Only after all 10 parts are modeled as Bodies in the root folder.",
      "Never—Components are only for sheet metal."
    ],
    answerIndex: 0,
    explanation: "Creating and activating a Component first keeps its Sketches, Bodies, Origin, and Timeline cleanly isolated for Joints and BOMs."
  },
  "asm-02": {
    question: "When adding a Joint (J) between a movable Motor Cradle and a Grounded Base Plate, which component should you click FIRST?",
    options: [
      "Component 1: the movable Motor Cradle (it moves to Component 2).",
      "Component 1: the Grounded Base Plate.",
      "Order never matters in Fusion."
    ],
    answerIndex: 0,
    explanation: "Component 1 translates/rotates into position relative to Component 2. Picking the Grounded component first tries to move an immovable part."
  },
  "asm-03": {
    question: "For an M3 brass heat-set insert (OD ~4.6 mm knurl) in PETG, what hole diameter and radial boss thickness prevent cracking?",
    options: [
      "Ø 3.0 mm hole with 1.0 mm wall",
      "Ø 4.0 mm hole with >= 2.2 mm radial wall (boss OD >= 8.4 mm)",
      "Ø 5.5 mm hole with 0.8 mm wall"
    ],
    answerIndex: 1,
    explanation: "A Ø 4.0 mm pilot bore lets the knurled insert melt cleanly into PETG, and >= 2.2 mm radial wall resists hoop stress."
  },
  "srf-01": {
    question: "Your lofted catamaran hull looks complete in the Surface workspace, yet the slicer says 'Non-manifold / empty mesh'. Why?",
    options: [
      "Open Surface bodies have zero thickness until Stitched into a watertight solid or Thickened.",
      "Surface Lofts cannot be exported as 3MF.",
      "The hull needs at least 10 fillets first."
    ],
    answerIndex: 0,
    explanation: "Surfaces are infinitely thin skins. You must close all openings (Patch) and Stitch into a solid—or Thicken inward—to make a printable solid."
  },
  "srf-02": {
    question: "For a 3.0 mm cord silicone O-ring in a static face-seal IP67 box lid, why must the rectangular groove be ~4.0 mm wide (wider than 3.0 mm)?",
    options: [
      "So the O-ring drops out easily when opened.",
      "Because rubber is virtually incompressible—when compressed 25% vertically, it must bulge sideways into void space.",
      "Because 3D printers cannot print channels narrower than 4 mm."
    ],
    answerIndex: 1,
    explanation: "Elastomers conserve volume under compression. Target ~20–25% vertical squeeze (2.25 mm depth) and ~70–80% cross-sectional fill (~4.0 mm width)."
  },
  "srf-03": {
    question: "Why should you always extrude a flat Ø 22+ mm landing boss before cutting a PG7 cable gland hole on a curved motor pod?",
    options: [
      "The PG7 rubber bulkhead gasket and external flange require a flat sealing surface perpendicular to the gland axis.",
      "PG7 threads only exist on flat planes.",
      "Curved surfaces cannot have holes in Fusion."
    ],
    answerIndex: 0,
    explanation: "A rubber O-ring or flat EPDM washer cannot seal across a curved cylinder wall—it leaves crescent-shaped leak paths at the sides."
  },
  "pcb-01": {
    question: "Your electrical teammate moves the E22 LoRa module 6 mm to the right on Rev B of the custom PCB. What workflow minimizes mechanical rework?",
    options: [
      "Keep the PCB as a linked STEP reference component with origin at Mounting Hole #1 and use Replace Component.",
      "Break Link, explode all bodies, and manually Move every capacitor.",
      "Delete the enclosure and start over."
    ],
    answerIndex: 0,
    explanation: "A consistent ECAD origin + Replace Component preserves Joints and lets projected mounting/port sketches update cleanly."
  },
  "pcb-02": {
    question: "What happens if your waterproof enclosure wall is 5.5 mm thick at an SMA RF bulkhead connector whose thread length is only 6 mm?",
    options: [
      "The hex nut and lockwasher will not have enough exposed threads to tighten—spot-face the inside locally to ~3.0 mm.",
      "The 915 MHz RF signal doubles in gain.",
      "Nothing, SMA connectors self-thread into 5.5 mm plastic."
    ],
    answerIndex: 0,
    explanation: "Standard chassis SMA bulkheads only clear ~3.5–4.0 mm panels. Spot-facing an interior counterbore preserves outer strength while letting the nut seat fully."
  },
  "pcb-03": {
    question: "In the AEMS boat, why isolate the MQ135 + DHT11 outside the main sealed PCB box inside a baffled breather turret?",
    options: [
      "Both sensors must sample ambient air, and the MQ135's ~150 mA heater would skew temperature inside a sealed box.",
      "MQ135 sensors emit high-voltage sparks.",
      "DHT11 sensors only work underwater."
    ],
    answerIndex: 0,
    explanation: "Sealed boxes block air sampling and trap MQ135 heater warmth. An external baffled breather protects against splashes while measuring true ambient air."
  },
  "mfg-01": {
    question: "When creating a 2D Drawing of a motor pod with internal O-ring grooves, how should you dimension the groove depth?",
    options: [
      "Create a Section View A-A cutting through the groove and dimension visible solid edges.",
      "Attach dimensions directly to hidden dashed lines in the Front View.",
      "Type the number in a sticky note instead of dimensioning."
    ],
    answerIndex: 0,
    explanation: "ASME/ISO drafting practice avoids dimensioning to hidden lines—Section Views expose internal geometry cleanly and unambiguously."
  },
  "mfg-02": {
    question: "Which FDM filament is best suited for an outdoor Florida lake RC catamaran hull and waterproof enclosure, and why?",
    options: [
      "PLA — highest UV resistance and 95°C heat deflection.",
      "PETG or ASA — resists outdoor UV/sun heat softening (~75–95°C) and tolerates water far better than PLA.",
      "PVA — dissolves cleanly in lake water."
    ],
    answerIndex: 1,
    explanation: "PLA creeps and warps quickly in direct sun inside closed boxes (~50–60°C). PETG or ASA handles heat, moisture, and impact cleanly."
  },
  "mfg-03": {
    question: "Why export 3MF (High Refinement) for 3D printing and STEP (.stp) for GitHub archival instead of ASCII STL?",
    options: [
      "3MF embeds exact mm units cleanly at small size, and STEP preserves exact editable B-rep CAD surfaces.",
      "STL files cannot store holes.",
      "STEP files slice directly into G-code without a slicer."
    ],
    answerIndex: 0,
    explanation: "STL approximates curves into unitless triangles; 3MF is superior for slicers, and STEP preserves exact parametric B-rep geometry for CAD archival."
  },
  "cat1-01": {
    question: "Why should your twin 500 mm catamaran hulls displace roughly >= 2× the expected total boat weight at full submergence?",
    options: [
      "So the boat rides comfortably at ~40–50% draft with reserve buoyancy for waves, payload changes, and sensor stability.",
      "So the propellers stay completely out of the water.",
      "Because Fusion's Boundary Fill adds a 2× multiplier automatically."
    ],
    answerIndex: 0,
    explanation: "Targeting <= 50% draft keeps the bridge deck and IP67 electronics high above wake while preserving lateral roll stability."
  },
  "cat1-02": {
    question: "Per AEMS_Integration_Plan.md, what electrical noise component MUST fit inside each sealed motor pod right at the motor terminals?",
    options: [
      "A 0.1 µF ceramic capacitor across motor terminals (plus twisted motor leads) to suppress brush arcing noise.",
      "The 10k/15k MQ135 voltage divider.",
      "The ESP32-S3 USB-C port."
    ],
    answerIndex: 0,
    explanation: "Section 1 of AEMS_Integration_Plan.md specifies a 0.1 µF cap at each motor plus single-point grounding and separate motor battery power."
  },
  "cat1-03": {
    question: "When laying out the central IP67 box on the bridge deck, why place the 4×AA/NiMH motor battery low and near the hull longitudinal center?",
    options: [
      "It lowers the boat's Center of Gravity (CG) and keeps bow/stern trim level without listing.",
      "NiMH cells only discharge horizontally.",
      "It shortens the GPS mast height."
    ],
    answerIndex: 0,
    explanation: "Batteries are the heaviest single mass. Keeping them low and near the Center of Buoyancy prevents roll instability and stern squat."
  },
  "cat2-01": {
    question: "Why should you avoid building the NEO-M8N GPS + LoRa mast radome out of carbon-fiber tubes/plates directly over the GPS patch?",
    options: [
      "Carbon fiber is electrically conductive and shields/attenuates both 1.575 GHz GPS and 915 MHz LoRa RF signals.",
      "Carbon fiber dissolves in freshwater.",
      "Carbon fiber reflects ultrasonic depth sounders only."
    ],
    answerIndex: 0,
    explanation: "Use RF-transparent PETG/ABS/ASA or fiberglass for GPS radomes and antenna brackets, and separate the 915 MHz LoRa whip >= 85 mm from the GPS patch."
  },
  "cat2-02": {
    question: "How should the DS18B20 water temperature probe exit the central IP67 box down into the lake?",
    options: [
      "Through a dedicated PG7 cable gland sealing on the probe's waterproof jacket, held in a slotted protective keel bracket ~40 mm below waterline.",
      "Dangling loose through the top lid hinge gap.",
      "Glued inside the sealed electronics box with no water contact."
    ],
    answerIndex: 0,
    explanation: "A PG7 gland seals cleanly around the probe's ~4.5 mm cable while a slotted hull bracket prevents weeds or wakes from whipping the probe into props."
  },
  "cat2-03": {
    question: "What critical mechanical check must pass before sending any AEMS catamaran STEP/3MF files to the 3D printer?",
    options: [
      "Zero unintended Interference across pods/box/mast/harnesses, verified Y_CG ≈ 0 symmetry, and 3D cable bend radii >= 4× wire OD.",
      "At least 50% red overlap in Inspect > Interference.",
      "All components flattened into a single unlinked Body."
    ],
    answerIndex: 0,
    explanation: "Catching bolt clashes, tight cable kinks, and lateral CG imbalance in Fusion saves hours of failed prints and leaky bench tests."
  }
};

window.FUSION_CALC_DRILLS = {
  "skt-01": {
    title: "2D DOF Remaining Calculator",
    prompt: "A free rectangle (4 vertices, 4 lines) has 0 origin locks, Horizontal/Vertical constraints on all 4 sides, and Width = 60 mm applied. How many degrees of freedom (X/Y position + remaining height) remain?",
    unit: "DOF",
    expected: 3,
    tolerance: 0,
    hint: "Total rectangle shape+pose before origin lock = X_pos (1) + Y_pos (1) + Height (1) = 3 DOF."
  },
  "skt-02": {
    title: "Bolt Circle Coordinate Pitch",
    prompt: "A motor mount specifies 4× M3 holes on a 28.0 mm Pitch Circle Diameter (PCD). What is the square X/Y center-to-center spacing (PCD × 0.7071)?",
    unit: "mm",
    expected: 19.8,
    tolerance: 0.15,
    hint: "Compute 28.0 × sin(45°) = 28.0 × 0.7071 ≈ 19.80 mm."
  },
  "skt-03": {
    title: "Minimum Flange Outer Diameter",
    prompt: "With PCD = 44 mm, hole diameter = 3.2 mm, and minimum edge margin = 4.8 mm around each hole, compute the minimum flange OD (PCD + d_hole + 2 × margin).",
    unit: "mm",
    expected: 56.8,
    tolerance: 0.1,
    hint: "OD = 44 + 3.2 + 2*(4.8) = 56.8 mm."
  },
  "sld-01": {
    title: "Heat-Set Standoff Boss OD",
    prompt: "You use an M3 brass heat-set insert requiring a 4.0 mm bore and want 2.3 mm minimum radial plastic wall around it. What outer boss diameter should you model?",
    unit: "mm",
    expected: 8.6,
    tolerance: 0.1,
    hint: "Boss OD = bore_d + 2 × wall = 4.0 + 2*(2.3) = 8.6 mm."
  },
  "sld-02": {
    title: "Perimeter-Matched Enclosure Wall",
    prompt: "Using a 0.42 mm line width, you want an exact 6-perimeter solid waterproof enclosure wall with zero infill gap. What wall_t (mm) should you enter?",
    unit: "mm",
    expected: 2.52,
    tolerance: 0.05,
    hint: "6 × 0.42 mm = 2.52 mm."
  },
  "sld-03": {
    title: "Safe Cable Sweep Bend Radius",
    prompt: "Your motor pod umbilical cable jacket has OD = 5.5 mm. Using R_bend >= 4 × OD, what minimum centerline bend radius should your Sweep/Pipe path enforce?",
    unit: "mm",
    expected: 22.0,
    tolerance: 0.5,
    hint: "4 × 5.5 mm = 22.0 mm."
  },
  "asm-03": {
    title: "Max M3 Screw Length Stack-Up",
    prompt: "Lid thickness = 3.2 mm, compressed gasket = 0.8 mm, insert pocket depth = 7.0 mm, safety bottom clearance = 1.0 mm. What is L_screw_max?",
    unit: "mm",
    expected: 10.0,
    tolerance: 0.1,
    hint: "3.2 + 0.8 + 7.0 - 1.0 = 10.0 mm (use an M3×10 mm screw)."
  },
  "srf-02": {
    title: "O-Ring Groove Depth (25% Squeeze)",
    prompt: "You buy a 3.0 mm cord silicone O-ring for the central AEMS IP67 box. Targeting 25% compression (d_groove = 0.75 × cord), what groove depth (mm) do you cut?",
    unit: "mm",
    expected: 2.25,
    tolerance: 0.05,
    hint: "0.75 × 3.0 mm = 2.25 mm deep (with ~4.0 mm groove width)."
  },
  "srf-03": {
    title: "PG7 Gland Panel Hole Check",
    prompt: "What is the standard nominal panel pass-through drill/extrude diameter (mm) for a PG7 waterproof cable gland?",
    unit: "mm",
    expected: 12.7,
    tolerance: 0.2,
    hint: "PG7 thread OD is ~12.5 mm; model 12.7 mm clearance bore on a >= 22 mm flat pad."
  },
  "pcb-01": {
    title: "Internal Box Height Budget",
    prompt: "Standoff = 8.0 mm, FR4 PCB = 1.6 mm, tallest component (ESP32-S3 + header) = 24.0 mm, top wire margin = 6.0 mm. What minimum internal box height is required?",
    unit: "mm",
    expected: 39.6,
    tolerance: 0.2,
    hint: "8.0 + 1.6 + 24.0 + 6.0 = 39.6 mm (round up to >= 42–55 mm for cable slack)."
  },
  "pcb-03": {
    title: "PCB Sled Slot Width",
    prompt: "Your removable sled rail is 3.0 mm thick and you want 0.25 mm sliding clearance on EACH side inside the box guide slot. What total slot width do you cut?",
    unit: "mm",
    expected: 3.5,
    tolerance: 0.05,
    hint: "3.0 + 2*(0.25) = 3.50 mm."
  },
  "mfg-02": {
    title: "M3 Clearance Hole (PETG 0.4 mm Nozzle)",
    prompt: "For a smooth non-binding M3 screw clearance hole in PETG (nominal bolt OD 3.0 mm + 0.2–0.3 mm FDM allowance), what typical diameter do you model?",
    unit: "mm",
    expected: 3.2,
    tolerance: 0.15,
    hint: "3.2 mm (to 3.3 mm) clears an M3 thread cleanly off most FDM printers."
  },
  "cat1-01": {
    title: "Catamaran Twin-Hull Buoyancy Capacity",
    prompt: "Each 500 mm hull has total internal displaced volume 3,100 cm³. At 45% submerged draft across BOTH hulls (2 × 0.45 × 3,100 cm³, freshwater 1 g/cm³), how many kg of total boat mass can it float?",
    unit: "kg",
    expected: 2.79,
    tolerance: 0.05,
    hint: "2 × 0.45 × 3,100 g = 2,790 g = 2.79 kg (leaving 55% reserve freeboard!)."
  },
  "cat1-03": {
    title: "Central IP67 Box Min Internal Length",
    prompt: "Custom PCB = 100 mm, internal divider wall = 3 mm, 4×AA NiMH battery pack = 62 mm, plus 10 mm end wire margin. Minimum internal box length?",
    unit: "mm",
    expected: 175,
    tolerance: 2,
    hint: "100 + 3 + 62 + 10 = 175 mm."
  },
  "cat2-01": {
    title: "915 MHz Quarter-Wave Antenna Reference",
    prompt: "At 915 MHz (c = 3×10^8 m/s), what is one quarter wavelength (lambda/4) in millimeters (round to nearest mm)?",
    unit: "mm",
    expected: 82,
    tolerance: 2,
    hint: "lambda = 300 / 915 = 0.3279 m -> lambda/4 ≈ 82 mm."
  }
};

window.FUSION_SHORTCUTS = [
  { key: "S", workspace: "Any", command: "Shortcut Toolbox", note: "Opens context-aware quick search for ANY Fusion command." },
  { key: "L", workspace: "Sketch", command: "Line", note: "Draw straight lines; click-drag from endpoint creates a tangent arc." },
  { key: "C", workspace: "Sketch", command: "Center Diameter Circle", note: "Quick bolt holes, shafts, and bulkhead bores." },
  { key: "D", workspace: "Sketch", command: "Sketch Dimension", note: "Apply parametric dimensions or math expressions (e.g., width/2)." },
  { key: "X", workspace: "Sketch", command: "Construction Toggle", note: "Switch selected sketch curves between solid profile and dashed construction." },
  { key: "O", workspace: "Sketch", command: "Offset", note: "Create wall offsets and concentric O-ring channels." },
  { key: "T", workspace: "Sketch", command: "Trim", note: "Snip intersecting lines; check constraints right after trimming." },
  { key: "P", workspace: "Sketch", command: "Project", note: "Pull existing 3D edges/PCB holes onto the active sketch plane." },
  { key: "E", workspace: "Solid", command: "Extrude", note: "Create/Join/Cut/Intersect solids from closed sketch profiles." },
  { key: "Q", workspace: "Solid", command: "Press Pull", note: "Offset faces for rapid FDM fit clearances (+0.15 mm)." },
  { key: "F", workspace: "Solid", command: "Fillet", note: "Round edges for stress relief—always place near end of Timeline." },
  { key: "H", workspace: "Solid", command: "Hole", note: "Counterbore, countersink, and tapped hardware holes." },
  { key: "J", workspace: "Assemble", command: "Joint", note: "Mate Components (Rigid, Revolute, Slider); hold Ctrl to lock face snap." },
  { key: "I", workspace: "Inspect", command: "Measure", note: "Verify wall thickness, hole pitch, and clearance distances." },
  { key: "M", workspace: "Solid", command: "Move / Copy", note: "Use for bodies only—use Joint (J) for Components." }
];

window.CATAMARAN_CODESIGN_DEFAULTS = [
  { param: "hull_len", value: 500, unit: "mm", group: "Hulls", comment: "Overall length of each pontoon (split at 250 mm for printing)" },
  { param: "hull_beam", value: 95, unit: "mm", group: "Hulls", comment: "Max width of a single pontoon" },
  { param: "hull_depth", value: 90, unit: "mm", group: "Hulls", comment: "Pontoon height keel-to-deck" },
  { param: "hull_spacing", value: 320, unit: "mm", group: "Hulls", comment: "Center-to-center spacing between port and starboard hulls" },
  { param: "wall_t", value: 2.8, unit: "mm", group: "Structure", comment: "Watertight PETG/ASA perimeter wall thickness" },
  { param: "motor_od", value: 28.0, unit: "mm", group: "Propulsion", comment: "Brushed DC motor housing OD (update to exact motor spec)" },
  { param: "motor_len", value: 48.0, unit: "mm", group: "Propulsion", comment: "Motor can length excluding shaft" },
  { param: "stuffing_od", value: 7.0, unit: "mm", group: "Propulsion", comment: "Brass propeller stuffing tube outer diameter" },
  { param: "pcb_w", value: 80.0, unit: "mm", group: "Electronics", comment: "Custom AEMS carrier PCB width" },
  { param: "pcb_l", value: 100.0, unit: "mm", group: "Electronics", comment: "Custom AEMS carrier PCB length" },
  { param: "batt_l", value: 62.0, unit: "mm", group: "Electronics", comment: "4xAA / NiMH motor battery pack length" },
  { param: "batt_w", value: 58.0, unit: "mm", group: "Electronics", comment: "4xAA / NiMH motor battery pack width" },
  { param: "oring_cord", value: 3.0, unit: "mm", group: "Sealing", comment: "Main IP67 box O-ring cord diameter (groove = 2.25 x 4.0 mm)" },
  { param: "pg7_hole", value: 12.7, unit: "mm", group: "Sealing", comment: "PG7 cable gland pass-through hole diameter" },
  { param: "mast_h", value: 220.0, unit: "mm", group: "Mast & RF", comment: "Elevated GPS NEO-M8N & 915 MHz E22 LoRa mast height" },
  { param: "m3_clear", value: 3.2, unit: "mm", group: "Fasteners", comment: "M3 bolt clearance hole in PETG/ASA" },
  { param: "m3_heatset", value: 4.0, unit: "mm", group: "Fasteners", comment: "M3 brass heat-set insert pilot bore" }
];
