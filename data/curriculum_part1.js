window.FUSION_MODULES = window.FUSION_MODULES || [];

window.FUSION_MODULES.push(
  {
    id: "skt",
    code: "SKT",
    domain: "sketch_solid",
    name: "Parametric 2D Sketching",
    levelTrack: "Module 01 • Foundation",
    pdfFile: "assignments/01-sketching.pdf",
    pdfTitle: "Assignment 01: Parametric 2D Sketching & Constraint Discipline",
    figure: "assets/figures/fig01_sketch_constraints.png",
    figureCaption: "Fig 1.1 — Under-defined blue geometry with open degrees of freedom (left) vs. fully constrained black profile locked to the origin (right).",
    description: "Master sketch planes, geometric constraints, construction geometry, smart dimensions, and Fusion's blue-to-black full-constraint rule before touching 3D features.",
    units: [
      {
        id: "skt-01",
        code: "SKT-01",
        title: "Origin, Planes & Black-Line Constraint Discipline",
        level: "Foundation",
        summary: "Anchor every sketch to the Origin so geometry stays predictable during parametric edits. Understand why blue lines mean unfinished degrees of freedom (DOF) and black lines with a browser padlock mean a rock-solid model.",
        tip: "Never drag a sketch to 'eyeball' alignment. Lock one corner or center point to the Origin first using Coincident or Midpoint, then add geometric constraints before typing dimensions.",
        tags: ["origin", "planes", "DOF", "fully constrained", "black lines"],
        tools: [
          { name: "Create Sketch", path: "Solid > Create > Create Sketch", shortcut: "Shift+S / Toolbar", purpose: "Starts a 2D parametric sketch on an origin plane (XY, XZ, YZ) or planar face." },
          { name: "Line", path: "Sketch > Create > Line", shortcut: "L", purpose: "Draws straight segments; click-and-hold transitions smoothly into a tangent arc." },
          { name: "Center Diameter Circle", path: "Sketch > Create > Circle", shortcut: "C", purpose: "Creates circles anchored by center and diameter—preferred for bolt holes and shafts." },
          { name: "Center Rectangle", path: "Sketch > Create > Rectangle > Center", shortcut: "R (Palette)", purpose: "Draws symmetric rectangles centered on the origin or a reference point." },
          { name: "Look At / Slice", path: "Sketch Palette > Look At / Slice", shortcut: "Sketch Palette", purpose: "Re-orients the camera normal to the sketch plane or slices solid geometry blocking your view." }
        ],
        concepts: [
          "Every unanchored 2D point has 2 degrees of freedom (X and Y); a line segment has 4 DOF until constrained.",
          "Blue sketch entities are under-defined and will drift unpredictably when upstream dimensions change.",
          "Black entities plus the red/orange padlock icon on the Sketch node in the Browser confirm 0 remaining DOF.",
          "Selecting XY (top-down boat deck), XZ (side profile), or YZ (hull cross-section) intentionally aligns your assembly with Fusion's ViewCube."
        ],
        formulas: [
          {
            title: "2D Degrees of Freedom Budget",
            expr: "DOF_remaining = 2 * N_points - N_constraints - N_dimensions",
            note: "Locking one point to the Origin removes 2 DOF immediately; Horizontal/Vertical removes 1 DOF per line."
          }
        ],
        interactiveTask: {
          title: "Lab 1.1 — Origin-Locked Mounting Plate",
          goal: "Create a 60 mm × 40 mm rectangular mounting plate centered on the XY Origin with a Ø 22 mm center bore—using the minimum number of dimensions.",
          steps: [
            "Open a new design, create a Sketch on the XY plane, and choose Center Rectangle anchored at the Origin.",
            "Draw one Center Diameter Circle (C) snapped Coincident to the Origin.",
            "Add only 3 smart dimensions (D): width = 60 mm, height = 40 mm, bore = 22 mm.",
            "Verify every line and circle turns black and the Sketch icon shows the padlock."
          ],
          verify: "Drag any corner or circle edge with your mouse—nothing should move. Open Sketch Palette > Show Constraints to confirm symmetry."
        }
      },
      {
        id: "skt-02",
        code: "SKT-02",
        title: "Geometric Constraints, Construction Lines & Smart Dimensions",
        level: "Foundation",
        summary: "Replace redundant numeric dimensions with geometric constraints (Equal, Tangent, Collinear, Symmetric, Concentric) and construction geometry (X) so changing one master value updates the whole part.",
        tip: "Apply geometric constraints BEFORE adding numeric dimensions. Over-constraining triggers a warning—when in doubt, delete duplicate numbers and use Equal (=) instead.",
        tags: ["constraints", "construction", "tangent", "symmetric", "dimensions"],
        tools: [
          { name: "Construction Toggle", path: "Sketch Palette > Construction", shortcut: "X", purpose: "Converts selected lines/circles into dashed reference guides ignored by Extrude." },
          { name: "Sketch Dimension", path: "Sketch > Create > Sketch Dimension", shortcut: "D", purpose: "Applies linear, angular, diameter, or radius dimensions—supports equations like width/2." },
          { name: "Equal Constraint", path: "Sketch > Constraints > Equal", shortcut: "Toolbar", purpose: "Forces multiple holes, fillets, or wall segments to share one driving dimension." },
          { name: "Tangent Constraint", path: "Sketch > Constraints > Tangent", shortcut: "Toolbar", purpose: "Ensures smooth G1 continuity where straight lines meet arcs without sharp corners." },
          { name: "Project / Include", path: "Sketch > Create > Project", shortcut: "P", purpose: "Projects edges or holes from existing 3D bodies into the current sketch (purple geometry)." }
        ],
        concepts: [
          "Construction lines (shortcut X) define bolt circles, centerlines for Mirror, and clearance envelopes without splitting closed profiles.",
          "Driven dimensions (parentheses, e.g., (42.43)) measure geometry without driving it—useful for diagonal clearance checks.",
          "Tangent + Coincident constraints on slot arcs prevent self-intersecting profiles that fail to Extrude.",
          "Use parameter expressions inside the D box (e.g., 'bolt_pcd / 2') to link geometry mathematically."
        ],
        formulas: [
          {
            title: "4-Bolt Square Pitch from Pitch Circle Diameter (PCD)",
            expr: "pitch = PCD / sqrt(2) = PCD * 0.7071",
            note: "Useful when converting circular motor mount datasheets (e.g., 25 mm PCD) to X/Y coordinates."
          }
        ],
        interactiveTask: {
          title: "Lab 1.2 — Tangent Slot & Construction Bolt Circle",
          goal: "Sketch a 25 mm PCD construction circle with four Ø 3.2 mm M3 mounting holes driven by a single diameter dimension and Equal constraints.",
          steps: [
            "Draw a 25 mm circle centered on the Origin and press X to convert it to Construction geometry.",
            "Draw two orthogonal Construction lines through the Origin at 45° and 135°.",
            "Place four Ø 3.2 mm circles at the intersections, dimension only one to 3.2 mm, and link the other three with Equal (=).",
            "Confirm all 4 holes turn black and resize together when you edit 3.2 mm to 3.4 mm."
          ],
          verify: "Edit the single 3.2 mm dimension to 4.0 mm and confirm all four holes update simultaneously with zero warnings."
        }
      },
      {
        id: "skt-03",
        code: "SKT-03",
        title: "Offset, Mirror, Pattern & Motor-Flange Sketch Lab",
        level: "Intermediate",
        summary: "Accelerate symmetric hardware sketches using Mirror, Circular/Rectangular Pattern, Offset, and Trim—then apply everything to a real sealed motor-pod bulkhead flange.",
        tip: "Prefer 3D solid Mirror/Pattern for complex features, but use Sketch Mirror across a construction centerline whenever you need a single clean closed profile for Extrude.",
        tags: ["offset", "mirror", "pattern", "trim", "motor flange"],
        tools: [
          { name: "Offset", path: "Sketch > Modify > Offset", shortcut: "O", purpose: "Creates parallel inner/outer wall or O-ring groove contours at an exact wall thickness." },
          { name: "Mirror", path: "Sketch > Create > Mirror", shortcut: "Toolbar", purpose: "Mirrors sketch curves across a construction centerline while maintaining live symmetry." },
          { name: "Circular Pattern", path: "Sketch > Create > Circular Pattern", shortcut: "Toolbar", purpose: "Arrays bolt holes or cooling slots evenly around a shaft centerpoint." },
          { name: "Trim", path: "Sketch > Modify > Trim", shortcut: "T", purpose: "Cuts overlapping sketch segments cleanly; hover to preview red cut target." },
          { name: "Sketch Fillet", path: "Sketch > Modify > Fillet", shortcut: "Toolbar", purpose: "Rounds sharp 2D corners before extrusion (use sparingly vs. 3D Fillet)." }
        ],
        concepts: [
          "Offset tracks parent geometry associatively; negative offsets step inward, positive offsets step outward.",
          "Trimming lines can accidentally delete Coincident or Symmetry constraints—inspect for blue lines immediately after using Trim (T).",
          "Closed profiles shade light blue in Fusion; if a profile doesn't shade blue, zoom in on endpoints for a tiny gap."
        ],
        formulas: [
          {
            title: "Flange Outer Diameter from Bolt Circle & Edge Margin",
            expr: "OD_flange = PCD + d_hole + 2 * margin_min",
            note: "Keep margin_min >= 1.5 * d_hole (at least 4.5 mm around M3 holes) for 3D-printed PETG/ASA."
          }
        ],
        interactiveTask: {
          title: "Lab 1.3 — Capstone Preview: Motor Pod Bulkhead Flange",
          goal: "Sketch a fully constrained bulkhead flange for a 36 mm OD brushed motor pod with a 12 mm stuffing-tube center bore, 4× M3 holes on a 44 mm PCD, and a 3.0 mm offset wall ring.",
          steps: [
            "Define User Parameters: pod_id = 36 mm, wall_t = 3 mm, bore_d = 12 mm, pcd = 44 mm.",
            "Sketch the inner circle (pod_id) and Offset outward by wall_t and 12 mm for the outer flange.",
            "Add the center bore_d circle and Circular Pattern 4× Ø 3.2 mm M3 holes on the pcd construction circle.",
            "Confirm closed profile shading on the flange ring and 0 unconstrained blue entities."
          ],
          verify: "Temporarily change wall_t from 3 mm to 4 mm in Modify > Change Parameters and confirm the flange updates cleanly without breaking."
        }
      }
    ]
  },
  {
    id: "sld",
    code: "SLD",
    domain: "sketch_solid",
    name: "Solid & Feature Modeling",
    levelTrack: "Module 02 • Core 3D",
    pdfFile: "assignments/02-solid-modeling.pdf",
    pdfTitle: "Assignment 02: Parametric Solid Modeling & Feature Timeline",
    figure: "assets/figures/fig02_solid_timeline.png",
    figureCaption: "Fig 2.1 — Recommended parametric timeline sequence: Sketch -> Extrude -> Shell + Rib -> Fillet/Chamfer -> Section Analysis.",
    description: "Turn constrained 2D sketches into robust parametric 3D solids using Extrude, Revolve, Shell, Rib, Loft, Sweep, User Parameters (fx), and clean Timeline ordering.",
    units: [
      {
        id: "sld-01",
        code: "SLD-01",
        title: "Extrude, Revolve & Parametric Equations (fx)",
        level: "Foundation",
        summary: "Build 3D geometry from sketches using Extrude and Revolve while driving dimensions through Modify > Change Parameters so every wall, clearance, and standoff scales automatically.",
        tip: "Set Extrude Extent to 'To Object' instead of blind distance wherever two features must stay flush when height changes.",
        tags: ["extrude", "revolve", "parameters", "fx", "to object"],
        tools: [
          { name: "Extrude", path: "Solid > Create > Extrude", shortcut: "E", purpose: "Sweeps 2D profiles linearly into New Body, Join, Cut, or Intersect solids." },
          { name: "Revolve", path: "Solid > Create > Revolve", shortcut: "Toolbar", purpose: "Spins a half-profile 360° around an axis—ideal for motor pods, propeller hubs, and cable glands." },
          { name: "Change Parameters", path: "Solid > Modify > Change Parameters", shortcut: "S > Change Parameters", purpose: "Central spreadsheet of named variables (wall_t, pcb_w, clearance) and expressions." },
          { name: "Press Pull", path: "Solid > Modify > Press Pull", shortcut: "Q", purpose: "Context-sensitive offset/extrude/fillet tool—great for quick tolerance adjustments (+0.15 mm)." },
          { name: "Hole", path: "Solid > Create > Hole", shortcut: "H", purpose: "Creates counterbored, countersunk, or tapped holes from sketch points or face references." }
        ],
        concepts: [
          "Always name critical User Parameters (wall_t, m3_clear, m3_heatset, lid_h) before creating complex solids.",
          "Revolve requires only half of the symmetric cross-section plus a center axis—never draw both halves.",
          "Using 'Symmetric' extrusion keeps the Origin plane centered through your part, making future Mirror features effortless."
        ],
        formulas: [
          {
            title: "FDM Clearance & Standoff Parameter Rules",
            expr: "m3_clear = 3.2 mm;  m3_heatset = 4.0 mm;  boss_od = m3_heatset + 2 * 2.2 mm = 8.4 mm",
            note: "Ensure at least 2.0–2.4 mm radial wall around brass heat-set inserts so plastic does not bulge or crack."
          }
        ],
        interactiveTask: {
          title: "Lab 2.1 — Parametric Standoff Block & Revolve Shaft Coupler",
          goal: "Model a 32 mm cylindrical motor coupler via Revolve with a 5.0 mm motor shaft bore and M3 set-screw Hole, driven entirely by Change Parameters.",
          steps: [
            "Create parameters: shaft_d = 5.0 mm, coupler_od = 14 mm, coupler_len = 22 mm.",
            "Sketch half the cross-section on XZ and Revolve 360° around the Z axis.",
            "Use Hole (H) on a Tangent Plane to add an M3 tapped radial set-screw hole.",
            "Inspect Properties > Mass (set material to Aluminum 6061 or PETG) and record exact volume."
          ],
          verify: "Edit shaft_d to 3.17 mm (standard 540/380 brushed motor shaft) and verify the coupler bore updates without errors."
        }
      },
      {
        id: "sld-02",
        code: "SLD-02",
        title: "Shell, Rib, Web & Feature Order in the Timeline",
        level: "Intermediate",
        summary: "Hollow solid housings in one step with Shell, reinforce thin walls using Rib and Web, and structure your Timeline so cosmetic fillets never break upstream parametric features.",
        tip: "Follow the 'Billet -> Hollow -> Reinforce -> Dress' rule: Base Extrudes first, Shell next, Ribs/Bosses after Shell, and Fillets/Chamfers dead last.",
        tags: ["shell", "rib", "web", "timeline", "fillet order"],
        tools: [
          { name: "Shell", path: "Solid > Modify > Shell", shortcut: "Toolbar", purpose: "Removes selected faces and hollows a solid to an exact uniform wall thickness." },
          { name: "Rib", path: "Solid > Create > Rib", shortcut: "Toolbar", purpose: "Extrudes thin structural gussets perpendicular to a sketch line up to the enclosing walls." },
          { name: "Web", path: "Solid > Create > Web", shortcut: "Toolbar", purpose: "Creates an internal grid of stiffening walls from open sketch lines inside a shelled cavity." },
          { name: "Fillet / Chamfer", path: "Solid > Modify > Fillet / Chamfer", shortcut: "F / Toolbar", purpose: "Adds smooth stress-relief radii or 45° printable chamfers at the end of the timeline." },
          { name: "Timeline Marker", path: "Bottom Timeline Bar", shortcut: "Drag Marker", purpose: "Rolls back history to insert forgotten structural features before downstream fillets." }
        ],
        concepts: [
          "Putting Fillets BEFORE Shell forces Fusion to offset curved inner surfaces—often causing self-intersection failures. Shell first, or apply outer Fillet > Shell thickness.",
          "Internal structural Ribs should have thickness ~0.5× to 0.7× of wall_t (or >= 2 nozzle widths, e.g., 1.6 mm for a 0.4 mm nozzle).",
          "Chamfers (45°) print cleanly on bottom overhang edges on FDM 3D printers without support material; Fillets on bottom edges droop."
        ],
        formulas: [
          {
            title: "Minimum Printable Wall & Rib Sizing (0.4 mm Nozzle)",
            expr: "wall_t = N_perimeters * 0.42 mm  (e.g., 6 * 0.42 ≈ 2.52 mm -> 2.6 mm)",
            note: "Sizing enclosure walls as exact multiples of extrusion width eliminates tiny gap-fill vibrations and improves watertightness."
          }
        ],
        interactiveTask: {
          title: "Lab 2.2 — Shelled Electronics Tray with Web Grid",
          goal: "Create a 110 × 90 × 35 mm electronics tray, Shell to 2.6 mm, add an internal 1.6 mm Web stiffening grid on the floor, and finish bottom edges with a 1.5 mm printable Chamfer.",
          steps: [
            "Extrude the outer 110 × 90 × 35 mm block on XY.",
            "Shell the top face to wall_t = 2.6 mm (Inside direction).",
            "Create a sketch at Z = 10 mm with diagonal X-brace lines and run Web (1.6 mm thick, To Next).",
            "Add 1.5 mm Chamfer on the outer bottom edge and 3.0 mm Fillets on vertical corners."
          ],
          verify: "Roll the Timeline marker back before Shell, adjust outer width to 120 mm, roll forward, and verify zero yellow/red warnings."
        }
      },
      {
        id: "sld-03",
        code: "SLD-03",
        title: "Sweep, Loft, Threads & Section Analysis Lab",
        level: "Intermediate",
        summary: "Create smooth hydrodynamic profiles with Loft, route cables and pipes with Sweep, generate real 3D-printable Threads, and verify internal clearances using Section Analysis.",
        tip: "Always turn on 'Modeled' in the Thread dialog when 3D printing a cap or cable gland—otherwise Fusion only applies a cosmetic texture.",
        tags: ["sweep", "loft", "thread", "section analysis", "pipe"],
        tools: [
          { name: "Loft", path: "Solid > Create > Loft", shortcut: "Toolbar", purpose: "Transitions smoothly between two or more sketch profiles on parallel or angled planes (boat hulls!)." },
          { name: "Sweep", path: "Solid > Create > Sweep", shortcut: "Toolbar", purpose: "Sweeps a profile along a 2D or 3D spline path—ideal for wire conduits and O-ring channels." },
          { name: "Pipe", path: "Solid > Create > Pipe", shortcut: "Toolbar", purpose: "Quickly turns any sketch line or 3D spline into a hollow or solid circular tube (wires/tubes)." },
          { name: "Thread", path: "Solid > Create > Thread", shortcut: "Toolbar", purpose: "Adds ISO Metric or PG-series threads; check 'Modeled' for 3D printing." },
          { name: "Section Analysis", path: "Inspect > Section Analysis", shortcut: "Toolbar", purpose: "Slices the 3D viewport visually along any plane to verify wall thickness and internal clearance." }
        ],
        concepts: [
          "Loft works best when each profile has the same number of sketch vertices or uses Guide Rails to prevent twisting.",
          "For Sweep along tight bends, keep bend radius R_bend > 1.5 × profile_radius to avoid self-intersecting kinks.",
          "Section Analysis lives in the Browser under Analysis and can be toggled on/off anytime without modifying geometry."
        ],
        formulas: [
          {
            title: "Minimum Wire Bend Radius for Sweep/Pipe Routing",
            expr: "R_bend_min >= 4 * OD_cable",
            note: "Prevents kinking multi-conductor motor and sensor cables exiting PG7 glands."
          }
        ],
        interactiveTask: {
          title: "Lab 2.3 — Lofted Nose Cone & Modeled M12 Gland Nut",
          goal: "Loft a streamlined 80 mm long sonar/motor pod nose cone across 3 offset planes, Shell to 2.4 mm, and verify internal clearance with Section Analysis.",
          steps: [
            "Create 3 Offset Planes at Z = 0, Z = 40 mm, Z = 80 mm.",
            "Sketch ellipses/circles tapering from Ø 38 mm to Ø 26 mm to a point/Ø 6 mm tip.",
            "Loft across all 3 profiles with Tangent/Smooth continuity and Shell the rear open face to 2.4 mm.",
            "Turn on Inspect > Section Analysis on the XZ plane to confirm smooth uniform wall thickness."
          ],
          verify: "Measure wall thickness in the Section Analysis view using Inspect > Measure (I) across the nose curve."
        }
      }
    ]
  },
  {
    id: "asm",
    code: "ASM",
    domain: "assemblies_surfaces",
    name: "Assemblies, Joints & Hardware",
    levelTrack: "Module 03 • Multi-Part",
    pdfFile: "assignments/03-assemblies-joints.pdf",
    pdfTitle: "Assignment 03: Rule #1 Components, Joints & Fastener Audits",
    figure: "assets/figures/fig03_assembly_joints.png",
    figureCaption: "Fig 3.1 — Exploded motor pod assembly showing Component hierarchy, Revolute joint origin triad, and M3 heat-set fastener stack.",
    description: "Structure multi-part mechanical designs using Fusion Rule #1 (Components), mate parts cleanly with Rigid and Revolute Joints, insert McMaster-Carr fasteners, and catch collisions with Interference Check.",
    units: [
      {
        id: "asm-01",
        code: "ASM-01",
        title: "Rule #1 (Components vs. Bodies) & Browser Hygiene",
        level: "Foundation",
        summary: "Understand the single biggest difference between beginners and pros in Fusion: Bodies are modeling clay; Components are real-world parts that can move, receive Joints, and populate a BOM.",
        tip: "Follow Rule #1 religiously: before creating your first sketch for a new physical part, right-click the root document > New Component and activate it.",
        tags: ["rule 1", "components", "bodies", "ground", "BOM"],
        tools: [
          { name: "New Component", path: "Assemble > New Component", shortcut: "Toolbar", purpose: "Creates an isolated part container with its own Origin, Sketches, Bodies, and Timeline." },
          { name: "Activate Component", path: "Browser > Radio Dot", shortcut: "Click Dot", purpose: "Scopes new sketches, features, and timeline edits exclusively to that component." },
          { name: "Ground / Pin", path: "Browser > Right-Click > Ground", shortcut: "Context Menu", purpose: "Fixes the base frame component in 3D space so Joints move child parts relative to it." },
          { name: "Capture Position / Revert", path: "Position Contextual Panel", shortcut: "Toolbar", purpose: "Avoids cluttering the timeline with 'Move' features—always prefer Joints over Move." }
        ],
        concepts: [
          "Only Components can participate in Joints, Drawings Parts Lists (BOM), and independent motion.",
          "Never use the Move/Copy tool to align parts in an assembly; Move leaves zero parametric link if dimensions change.",
          "Ground the primary frame (e.g., Central Bridge Deck or Hull Pair) before adding any Joints."
        ],
        formulas: [
          {
            title: "Component Hierarchy Checklist",
            expr: "Root Assembly -> Sub-Assembly (Motor_Pod) -> Parts (Pod_Body, Pod_Cap, Motor, Coupler, Prop)",
            note: "Keep sub-assemblies modular so Left and Right catamaran motor pods share identical mirrored hardware."
          }
        ],
        interactiveTask: {
          title: "Lab 3.1 — Clean Multi-Component Structure",
          goal: "Convert an unstructured multi-body test file into a clean 4-component assembly (Base_Plate, Motor_Cradle, Motor_380, Shaft_Coupler) with Base_Plate Grounded.",
          steps: [
            "Create 4 empty Components under the root assembly and name them clearly.",
            "Activate Base_Plate and model a 60 × 40 × 5 mm plate, then Ground it.",
            "Activate Motor_Cradle and Motor_380 in turn to build each part inside its own local Origin.",
            "Confirm clicking Activate on any component filters the Timeline cleanly to only its features."
          ],
          verify: "Try dragging Base_Plate—it stays locked. Drag Motor_Cradle—it floats freely until Jointed."
        }
      },
      {
        id: "asm-02",
        code: "ASM-02",
        title: "Rigid, Revolute, Slider Joints & Motion Links",
        level: "Intermediate",
        summary: "Snap parts together mathematically using Joint Origins (J) with single-step alignment and offsets, animate propeller spin with Revolute joints, and couple motion across mechanisms.",
        tip: "Hold Ctrl (Windows) or Cmd (Mac) while hovering over a face to lock snap selection to that face's Joint Origins—this stops the cursor from jumping to adjacent edges.",
        tags: ["joints", "rigid", "revolute", "joint origin", "motion"],
        tools: [
          { name: "Joint", path: "Assemble > Joint", shortcut: "J", purpose: "Positions and constrains degrees of freedom between two Components in one operation." },
          { name: "As-Built Joint", path: "Assemble > As-Built Joint", shortcut: "Shift+J", purpose: "Adds a joint between components already modeled in their exact final positions." },
          { name: "Joint Origin", path: "Assemble > Joint Origin", shortcut: "Toolbar", purpose: "Creates a custom reference triad between two faces or offset from a centerpoint." },
          { name: "Edit Joint Limits", path: "Browser > Joints > Edit Limits", shortcut: "Context Menu", purpose: "Restricts Slider travel or Revolute rotation angles to realistic physical stops." }
        ],
        concepts: [
          "Rigid locks all 6 DOF (screwed brackets, glued lids); Revolute leaves 1 rotation DOF (motor shafts, propellers).",
          "Order of selection in Joint (J) matters: Component 1 moves TO Component 2 (pick the moving part first, Grounded base second).",
          "Use Joint Offsets (Z-offset = +1.5 mm) to add exact gasket or washer spacing without modifying part geometry."
        ],
        formulas: [
          {
            title: "Joint Selection Order Rule",
            expr: "Click Moving Part Origin FIRST -> Click Stationary/Grounded Part Origin SECOND",
            note: "Prevents Fusion from attempting to move a Grounded parent component."
          }
        ],
        interactiveTask: {
          title: "Lab 3.2 — Motor Shaft & Propeller Revolute Assembly",
          goal: "Mate Motor_Cradle to Base_Plate with a Rigid Joint (J), mate Motor_380 into the cradle, and attach Shaft_Coupler with a Revolute Joint that animates cleanly.",
          steps: [
            "Press J, hold Ctrl on the bottom face of Motor_Cradle to select its center Joint Origin, then select the top center of Base_Plate (Rigid).",
            "Join Motor_380 concentric to the cradle bore (Rigid, with axial offset so shaft protrudes 15 mm).",
            "Join Shaft_Coupler to the motor shaft tip using a Revolute Joint around the shaft Z-axis.",
            "Right-click the Revolute Joint > Animate Joint Relationships to watch smooth spin."
          ],
          verify: "Drag the Shaft_Coupler in the viewport—it rotates smoothly around the motor axis without translating sideways."
        }
      },
      {
        id: "asm-03",
        code: "ASM-03",
        title: "McMaster-Carr Fasteners, Heat-Set Inserts & Interference Audit",
        level: "Intermediate",
        summary: "Drop real ISO/DIN hardware straight from Fusion's built-in McMaster-Carr catalog, design proper brass heat-set insert bosses, and run Interference Inspection before printing a single gram of filament.",
        tip: "Always choose '3D STEP' (not IGES or 2D) inside Insert > Insert McMaster-Carr Component so fasteners arrive as crisp editable solid bodies.",
        tags: ["mcmaster", "heat-set insert", "M3", "interference", "clearance"],
        tools: [
          { name: "Insert McMaster-Carr", path: "Insert > Insert McMaster-Carr Component", shortcut: "Toolbar", purpose: "Downloads exact STEP models of M3 screws, nuts, O-rings, and PG7 cable glands directly into your assembly." },
          { name: "Interference", path: "Inspect > Interference", shortcut: "Toolbar", purpose: "Computes exact volumetric overlaps (highlighted in red) across selected assembly components." },
          { name: "Measure", path: "Inspect > Measure", shortcut: "I", purpose: "Measures minimum clearance distance, angle, arc radius, and XYZ delta between any two faces/edges." },
          { name: "Align", path: "Solid > Modify > Align", shortcut: "Toolbar", purpose: "Quick non-parametric alignment helper (follow with As-Built Joint if assembly moves)." }
        ],
        concepts: [
          "Standard M3 brass heat-set inserts (e.g., CNC Kitchen / Ruthex M3×5.7 mm) require a Ø 4.0 mm hole, ~6.5 mm deep, with a 0.5 mm lead-in chamfer.",
          "Include Coincident Thread Faces checkbox in Interference when checking real hardware, or ignore intentional thread bite.",
          "Check screw length against total stack-up: Screw_L <= Top_Clearance_Wall + Insert_Depth - 0.5 mm so screws never bottom out and crack the boss."
        ],
        formulas: [
          {
            title: "M3 Fastener Stack-Up Formula",
            expr: "L_screw_max = t_lid + t_gasket_compressed + d_pocket - 1.0 mm",
            note: "Verify with Section Analysis + Interference Check so no bolt tip punctures the waterproof enclosure floor."
          }
        ],
        interactiveTask: {
          title: "Lab 3.3 — Fastener Stack-Up & Collision Audit",
          goal: "Insert 4× M3×10 mm socket head cap screws from McMaster-Carr into your mounting plate assembly and run Inspect > Interference to prove zero unintended collisions.",
          steps: [
            "Open Insert > Insert McMaster-Carr Component, search 'M3 socket head screw 10 mm', and download 3D STEP.",
            "Joint one screw under the flange head to a counterbore edge (Rigid), then Pattern the component across all 4 holes.",
            "Run Inspect > Interference across all components and verify 0 red overlap volumes."
          ],
          verify: "Screenshot/record the 'No interferences detected' confirmation dialog in your assignment worksheet."
        }
      }
    ]
  }
);
