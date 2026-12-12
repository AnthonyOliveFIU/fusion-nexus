window.FUSION_MODULES = window.FUSION_MODULES || [];

window.FUSION_MODULES.push(
  {
    id: "cat1",
    code: "CAT1",
    domain: "catamaran_capstone",
    name: "Capstone I: Hulls, Bridge & Motor Pods",
    levelTrack: "Module 07 • AEMS Capstone",
    pdfFile: "assignments/07-catamaran-hulls-motors.pdf",
    pdfTitle: "Assignment 07: AEMS Twin Hulls, Bridge Deck & Sealed Motor Pods",
    figure: "assets/figures/fig07_catamaran_hulls_pods.png",
    figureCaption: "Fig 7.1 — Modular ~500 mm twin-hull AEMS catamaran architecture: parametric hulls, bridge deck, sealed motor pods with stuffing tubes, and central IP67 box.",
    description: "Begin the real SeniorProject RC Catamaran CAD build: design ~500 mm twin hulls sized via Archimedes buoyancy math, sealed dual motor pods with stuffing-tube shaft seals + 0.1 µF noise-cap space, and the central IP67 box.",
    units: [
      {
        id: "cat1-01",
        code: "CAT1-01",
        title: "Twin ~500 mm Parametric Catamaran Hulls & Buoyancy Check",
        level: "Capstone",
        summary: "Translate displacement math into a split-printable (~240 mm bed friendly) parametric catamaran pontoon pair with internal watertight bulkheads, deck mounting rails, and bow wave-piercing taper.",
        tip: "Most desktop 3D printers have a ~220–256 mm Z/X limit. Design each 500 mm hull in two keyed halves (Bow + Stern) joined with an internal alignment flange, M3 bolts, and marine silicone.",
        tags: ["catamaran", "hull", "buoyancy", "Archimedes", "AEMS"],
        tools: [
          { name: "Change Parameters (fx)", path: "Solid > Modify > Change Parameters", shortcut: "S > fx", purpose: "Locks hull_len (500 mm), hull_beam (95 mm), hull_depth (90 mm), and hull_spacing (320 mm)." },
          { name: "Surface Loft + Stitch", path: "Surface > Create > Loft", shortcut: "Toolbar", purpose: "Forms low-drag twin-hull pontoons with flat deck mounting saddles." },
          { name: "Split Body", path: "Solid > Modify > Split Body", shortcut: "Toolbar", purpose: "Splits 500 mm hulls into <= 250 mm printable sections with keyed alignment steps." },
          { name: "Boundary Fill", path: "Solid > Create > Boundary Fill", shortcut: "Toolbar", purpose: "Measures exact internal submerged volume up to the target waterline plane to prove float margin!" }
        ],
        concepts: [
          "Total displacement of both hulls at 50% draft MUST comfortably exceed total boat mass (target <= 50% submerged for stability in wake/wind).",
          "Spacing twin hulls ~300–340 mm center-to-center creates a wide stable roll stance and plenty of deck area for the central electronics box.",
          "Internal transverse bulkheads every ~150 mm prevent one hull puncture from flooding an entire pontoon."
        ],
        formulas: [
          {
            title: "Archimedes Catamaran Displacement Check",
            expr: "m_max_50pct = 2 * V_submerged_half * 0.001 kg/cm³ >= 1.5 * m_boat_total",
            note: "Example: Two 500×95×90 mm hulls (~3,100 cm³ each) displace ~6.2 kg total; at 45% draft they safely float ~2.8 kg of electronics, motors, and batteries."
          }
        ],
        interactiveTask: {
          title: "Lab 7.1 — Parametric Twin Hull & Waterline Volume Proof",
          goal: "Model the Port and Starboard AEMS catamaran hulls (500 mm length, split into 250 mm printable halves) and use Boundary Fill to verify submerged displacement at 45 mm draft.",
          steps: [
            "Enter your hull parameters from the Catamaran Co-Design Workbench (hull_len, hull_beam, hull_depth).",
            "Loft the hydrodynamic hull outer skin, Thicken inward 2.8 mm, and add top M4/M3 crossbeam mounting bosses.",
            "Split Body at midship (X = 250 mm) and add an overlapping lap joint + 4× M3 bolt tabs.",
            "Construct a Waterline Plane at 45 mm height and run Boundary Fill to verify displaced water mass >= 2.5 kg."
          ],
          verify: "Record single-hull displaced volume (cm³) and verify printed hull mass stays under 650 g per hull."
        }
      },
      {
        id: "cat1-02",
        code: "CAT1-02",
        title: "Sealed Motor Pods, Stuffing-Tube Shaft Seals & 0.1 µF Cap Bay",
        level: "Capstone",
        summary: "Engineer twin waterproof motor pods (one per hull for differential steering via TB6612FNG) featuring brass stuffing-tube propeller shaft seals, O-ring endcaps, internal 0.1 µF motor noise-suppression cap pockets, and upward PG7 cable glands.",
        tip: "Never forget AEMS Section 1 & 3.2: each DC motor gets a 0.1 µF ceramic capacitor soldered across its terminals inside the pod, and the stuffing tube should include a grease nipple/port for marine lithium grease.",
        tags: ["motor pod", "stuffing tube", "shaft seal", "TB6612FNG", "differential steering"],
        tools: [
          { name: "Revolve", path: "Solid > Create > Revolve", shortcut: "Toolbar", purpose: "Models streamlined cylindrical waterproof motor pods with tapered forward fairings." },
          { name: "Hole / Bore", path: "Solid > Create > Hole", shortcut: "H", purpose: "Creates concentric rear boss for the brass stuffing tube (OD 6–8 mm) and lip seal." },
          { name: "As-Built Joint (Revolute)", path: "Assemble > As-Built Joint", shortcut: "Shift+J", purpose: "Mates motor shaft, stuffing tube, and propeller cleanly along the thrust axis." },
          { name: "Pylon Sweep / Loft", path: "Solid > Create > Loft", shortcut: "Toolbar", purpose: "Connects each submerged motor pod up to the stern hull underside with a hollow wire conduit." }
        ],
        concepts: [
          "Differential steering uses identical Port and Starboard pods mirrored symmetrically—keep propeller rotation directions opposite (CW + CCW) if possible to cancel torque roll.",
          "Leave >= 12 mm behind the motor rear endbell for soldered 18 AWG leads + 0.1 µF suppression capacitor + strain-relief loop.",
          "Route motor wires UP through a hollow pylon or sealed PG7 gland into the hull/deck so splices never sit submerged."
        ],
        formulas: [
          {
            title: "Motor Pod Internal Sizing Budget",
            expr: "ID_pod >= D_motor + 3.0 mm (cooling/fit);  L_pod_int >= L_motor + L_shaft_coupler + 15 mm (wires + 0.1 uF cap)",
            note: "Verify propeller tip clearance >= 15 mm below the hull keel so props never strike the pontoon."
          }
        ],
        interactiveTask: {
          title: "Lab 7.2 — Sealed Dual Motor Pod Sub-Assembly",
          goal: "Model the complete Motor_Pod sub-assembly (housing, O-ring rear service cap, brass stuffing tube boss, motor dummy with 0.1 µF cap bay, prop, and PG7 exit boss) and mount it to both hulls.",
          steps: [
            "Model Motor_Pod_Housing around your chosen motor diameter (e.g., 28–36 mm) with a 2.8 mm wall and O-ring endcap.",
            "Add a rear coaxial boss sized for your stuffing tube OD + marine grease collar.",
            "Add a streamlined vertical pylon attaching to the hull stern with an internal Ø 10 mm wire channel + PG7 gland seat.",
            "Mirror/Instance Motor_Pod onto both Port and Starboard hulls and check Interference."
          ],
          verify: "Verify via Section Analysis that motor terminals + 0.1 µF cap have >= 8 mm clearance from the O-ring endcap and zero interference."
        }
      },
      {
        id: "cat1-03",
        code: "CAT1-03",
        title: "Crossbeam Bridge Deck & Central IP67 Electronics/Battery Box",
        level: "Capstone",
        summary: "Tie the two hulls together with a stiff aluminum/printed crossbeam bridge deck that carries the central IP67 waterproof box housing the 80×100 mm custom PCB, E22 LoRa module, and isolated 4×AA/NiMH motor battery bay.",
        tip: "Place the heaviest component—the motor battery pack (4×AA/NiMH or LiFePO4)—low and near the longitudinal Center of Gravity inside the central bridge box, separated by an internal partition from the custom PCB.",
        tags: ["bridge deck", "IP67 box", "battery bay", "center of gravity", "AEMS"],
        tools: [
          { name: "Rectangular Pattern", path: "Solid > Create > Rectangular Pattern", shortcut: "Toolbar", purpose: "Creates lightweight truss cutouts in the bridge deck while preserving torsional stiffness." },
          { name: "Shell + Lip/Groove", path: "Solid > Modify > Shell", shortcut: "Toolbar", purpose: "Builds the main IP67 electronics + battery enclosure with captive M3 O-ring lid." },
          { name: "Internal Partition Web", path: "Solid > Create > Web", shortcut: "Toolbar", purpose: "Separates the removable PCB sled compartment from the Velcro-strapped motor battery compartment." },
          { name: "Center of Mass", path: "Inspect > Center of Mass", shortcut: "Toolbar", purpose: "Checks lateral (Y) symmetry so Port and Starboard hulls ride at identical draft." }
        ],
        concepts: [
          "The central box needs clear top lid access (thumbscrews or captive M3 bolts) for bench USB-C flashing and battery swaps.",
          "Include 4× PG7 bulkhead pads on the lower side/aft walls of the central box: Left Motor Power/PWM, Right Motor Power/PWM, DS18B20 Water Probe, and Mast/Sensor Harness.",
          "Keep a transparent polycarbonate or PETG inspection window (optional) or external LED light-pipe hole to see ESP32/E22 status LEDs without opening the seal at the lake."
        ],
        formulas: [
          {
            title: "Central Box Envelope (PCB + 4×AA Pack + Glands)",
            expr: "L_int >= 165 mm (100 mm PCB + 65 mm battery bay);  W_int >= 110 mm;  H_int >= 55 mm",
            note: "Gives clean separation between the 4.8–6 V motor battery and the 80×100 mm carrier PCB while fitting PG7 locknuts comfortably."
          }
        ],
        interactiveTask: {
          title: "Lab 7.3 — Bridge Deck & Main IP67 Enclosure Assembly",
          goal: "Design the structural crossbeam bridge deck and central IP67 box (PCB bay + 4×AA battery bay + 4× PG7 bulkhead bosses + O-ring lid), and Joint it squarely onto the twin hulls.",
          steps: [
            "Model the Bridge_Deck spanning hull_spacing with M4 bolt flanges onto both hulls.",
            "Build Main_IP67_Box (170 × 116 × 60 mm internal) with a 3.0 mm O-ring groove, internal battery divider wall, and 4× PG7 bulkhead pads.",
            "Drop in your Lab 5.3 AEMS PCB Sled + mock 4×AA battery pack (62 × 58 × 16 mm).",
            "Check Inspect > Center of Mass to verify Y_CG ≈ 0.0 mm (balanced left-to-right)."
          ],
          verify: "Confirm all 4 PG7 internal locknuts clear the PCB sled and battery holder by >= 5.0 mm."
        }
      }
    ]
  },
  {
    id: "cat2",
    code: "CAT2",
    domain: "catamaran_capstone",
    name: "Capstone II: Mast, Sensors & Wiring",
    levelTrack: "Module 08 • Full System",
    pdfFile: "assignments/08-catamaran-sensors-wiring.pdf",
    pdfTitle: "Assignment 08: Elevated GPS/LoRa Mast, Sensors & Inter-Container Wiring",
    figure: "assets/figures/fig08_catamaran_mast_wiring.png",
    figureCaption: "Fig 8.1 — Complete AEMS integration: elevated NEO-M8N GPS + 915 MHz E22 LoRa mast, submerged DS18B20 probe, splash-shielded DHT11/MQ135 housing, and PG7 cable conduits.",
    description: "Finish the full AEMS catamaran mechanical assembly: add the elevated GPS NEO-M8N & E22-900T22D antenna mast, DS18B20/DHT11/MQ135 environmental sensor mounts, swept PG7 cable harnesses between containers, and run the final CG & interference sign-off.",
    units: [
      {
        id: "cat2-01",
        code: "CAT2-01",
        title: "Elevated NEO-M8N GPS & 915 MHz E22 LoRa Antenna Mast",
        level: "Capstone",
        summary: "Design a rigid, splash-proof elevated mast on the central IP67 enclosure holding the NEO-M8N GPS module skyward (ceramic patch horizontal) and the E22-900T22D 915 MHz LoRa whip antenna clear of water reflections and RF shadowing.",
        tip: "Never transmit with the E22 without the antenna connected, and keep the 915 MHz whip at least 80–100 mm away from the GPS ceramic patch + metal battery pack to preserve GPS lock and RF range.",
        tags: ["GPS", "NEO-M8N", "LoRa", "E22-900T22D", "antenna mast"],
        tools: [
          { name: "Pipe / Sweep", path: "Solid > Create > Pipe", shortcut: "Toolbar", purpose: "Models a hollow carbon-fiber/aluminum/PETG mast tube (e.g., Ø 16 mm OD / 12 mm ID) for internal GPS wires." },
          { name: "Extrude + Snap/Clamps", path: "Solid > Create > Extrude", shortcut: "E", purpose: "Creates the weather-resistant top GPS puck radome tray and side SMA antenna bracket." },
          { name: "Thread / Bayonet Boss", path: "Solid > Create > Thread", shortcut: "Toolbar", purpose: "Secures the mast base collar cleanly onto a flat O-ringed boss atop the IP67 lid." }
        ],
        concepts: [
          "The NEO-M8N ceramic patch antenna MUST face straight up (+Z) with an unobstructed hemisphere—cover it only with thin (1.2–1.6 mm) RF-transparent PETG/ABS, never carbon fiber!",
          "Note on carbon fiber: carbon fiber is electrically conductive and blocks both 1.575 GHz GPS and 915 MHz LoRa signals—use fiberglass, aluminum mast with offset plastic bracket, or PETG.",
          "Elevate the LoRa whip >= 200 mm above the lake waterline to maximize Fresnel zone clearance over water."
        ],
        formulas: [
          {
            title: "915 MHz Quarter-Wave & RF Separation",
            expr: "lambda_915 / 4 ≈ 82 mm;   d_sep(GPS_to_LoRa) >= 85 mm",
            note: "Separates the active GPS LNA front-end from 22 dBm (+158 mW) LoRa transmit bursts."
          }
        ],
        interactiveTask: {
          title: "Lab 8.1 — Modular GPS & LoRa Mast Sub-Assembly",
          goal: "Build a 220 mm elevated mast sub-assembly mounting cleanly to the IP67 lid, featuring an internal GPS UART wire channel, top covered GPS radome (1.4 mm thin PETG cap), and offset SMA 915 MHz antenna arm.",
          steps: [
            "Model Mast_Base_Flange with a 2.0 mm O-ring seal on the lid and a Ø 16 mm vertical mast tube (hollow Ø 10 mm bore).",
            "Create the top NEO-M8N cradle (28 × 28 mm board pocket + 1.4 mm snap-on splash dome).",
            "Add a horizontal offset arm (90 mm lateral offset) terminating in an SMA bulkhead / whip support collar.",
            "Joint Mast_Assembly onto Main_IP67_Box_Lid and verify lid removal clearance."
          ],
          verify: "Measure center-to-center distance between GPS patch and LoRa whip >= 85 mm and confirm zero conductive obstruction above GPS."
        }
      },
      {
        id: "cat2-02",
        code: "CAT2-02",
        title: "DS18B20 Submerged Probe Gland & DHT11/MQ135 Splash Breather",
        level: "Capstone",
        summary: "Mount all three environmental sensors properly for real field conditions: the waterproof DS18B20 stainless probe submerged below waterline via a PG7 gland, and the DHT11 + heated MQ135 housed inside a louvered splash-shielded breather turret.",
        tip: "The MQ135 heater warms air around it; place the DHT11 on the INTAKE side or separated by a baffle inside the louvered breather so MQ135 heat doesn't skew air_c and rh_pct telemetry.",
        tags: ["DS18B20", "DHT11", "MQ135", "sensor mount", "splash guard"],
        tools: [
          { name: "Rectangular Pattern (Louvers)", path: "Solid > Create > Rectangular Pattern", shortcut: "Toolbar", purpose: "Arrays downward-angled 45° rain/splash louvers around the air-sensor turret." },
          { name: "Extrude (Probe Clip)", path: "Solid > Create > Extrude", shortcut: "E", purpose: "Builds a rigid mid-hull drop bracket holding the Ø 6 mm DS18B20 stainless barrel 40 mm below waterline." },
          { name: "Section Analysis", path: "Inspect > Section Analysis", shortcut: "Toolbar", purpose: "Verifies splash baffle overlaps so direct spray cannot hit the DHT11 or MQ135 mesh." }
        ],
        concepts: [
          "DS18B20 probe cable (~4–5 mm OD) seals tightly in a standard PG7 gland; secure the stainless tip inside a slotted protective cage so lake weeds don't snag it.",
          "Louvered air hoods should angle downward 45° outward with an internal ePTFE hydrophobic membrane or offset vertical maze baffle.",
          "Remember AEMS pin/electrical safety: MQ135 AO outputs 0–5 V into the 10k/15k divider on the custom PCB—route its 4-pin harness through a dedicated upper sensor gland."
        ],
        formulas: [
          {
            title: "Submerged DS18B20 & Louver Baffle Geometry",
            expr: "z_probe = -40 mm below waterline;   louver_angle = 45 deg;   baffle_overlap >= 4 mm",
            note: "Ensures true water-temperature immersion even during gentle pitch/roll waves while blocking upward splashes."
          }
        ],
        interactiveTask: {
          title: "Lab 8.2 — Dual Sensor Interface Mounts",
          goal: "Model (1) the submerged DS18B20 keel clip + PG7 routing port, and (2) the louvered DHT11 + partitioned MQ135 splash-breather housing mounted high on the IP67 box side/front.",
          steps: [
            "Model DS18B20_Probe (Ø 6 × 50 mm cylinder) suspended 40 mm below the bridge deck inside a slotted guard bracket.",
            "Model Air_Sensor_Hood with downward 45° louvers, internal partition wall separating DHT11 from MQ135, and rear wire pass-through into Main_IP67_Box.",
            "Verify via Section Analysis that there is no straight line-of-sight from outside spray directly onto the DHT11 PCB."
          ],
          verify: "Confirm the DS18B20 tip sits cleanly below the Lab 7.1 waterline plane and clears both propellers by >= 120 mm."
        }
      },
      {
        id: "cat2-03",
        code: "CAT2-03",
        title: "PG7/M12 Inter-Container Cable Routing, CG Balance & Final Audit",
        level: "Capstone",
        summary: "Route realistic 3D power and motor signal harnesses between the central IP67 box and both sealed motor pods using 3D Sketch Splines + Pipe, check minimum bend radius, balance full-system Center of Gravity, and export your complete SeniorProject CAD package.",
        tip: "Use a dedicated 'Cable_Harness' sub-assembly with 3D Spline paths anchored to the center axis of each PG7 gland—if a motor pod moves 20 mm outward, the modeled wire harness stretches automatically!",
        tags: ["cable routing", "3D sketch", "pipe", "CG balance", "final audit"],
        tools: [
          { name: "3D Sketch + Spline", path: "Sketch > Create > Control Point Spline (3D Sketch ON)", shortcut: "Toolbar", purpose: "Draws smooth organic 3D cable curves connecting PG7 gland exits across containers." },
          { name: "Pipe", path: "Solid > Create > Pipe", shortcut: "Toolbar", purpose: "Sweeps Ø 5.5 mm umbilical jacket along 3D splines to visualize slack and chafe points." },
          { name: "Curvature / Minimum Radius", path: "Inspect > Measure / Curvature", shortcut: "Toolbar", purpose: "Verifies wire paths never bend tighter than 4× cable OD." },
          { name: "Interference + CG + BOM", path: "Inspect > Interference & Center of Mass", shortcut: "Toolbar", purpose: "Final mechanical sign-off before 3D printing and lake field tests." }
        ],
        concepts: [
          "Separate high-current motor PWM cables (Left/Right TB6612 VM twisted pairs) cleanly from sensitive analog/UART sensor leads (MQ135, GPS, DS18B20) as they exit the central box.",
          "Leave a gentle ~25 mm service drip loop on every umbilical so the IP67 lid or motor pod caps can open without yanking solder joints.",
          "Final Full-Boat Audit checks: (1) Zero solid interferences, (2) Lateral Y_CG within ±3 mm of centerline, (3) Longitudinal X_CG aligned near hull center of buoyancy, (4) Complete Parts List + STEP + 3MF archive."
        ],
        formulas: [
          {
            title: "Full-Boat Stability & Harness Sign-Off Targets",
            expr: "|Y_CG| <= 3.0 mm;   |X_CG - X_CB| <= 15 mm;   R_wire_bend >= 22 mm (for 5.5 mm jacket)",
            note: "Keeping CG aligned over Center of Buoyancy ensures level trim without nose-diving or stern squat under thrust."
          }
        ],
        interactiveTask: {
          title: "Lab 8.3 — Full AEMS Catamaran Wiring, CG & Readiness Sign-Off",
          goal: "Complete the 3D swept umbilical harnesses between the central IP67 box, both sealed motor pods, and sensors; run full-boat Interference + Center of Mass audits; and export your Co-Design Parameter Brief.",
          steps: [
            "Create a 3D Sketch linking the central box Left/Right PG7 gland centerpoints to the Port/Starboard motor pod glands with tangent lead-outs.",
            "Run Pipe (Ø 5.5 mm) along both motor cables and the DS18B20 probe cable.",
            "Assign final physical materials to all components (PETG hulls/boxes, Brass stuffing tubes, NiMH battery pack, FR4 PCB, Steel motors).",
            "Run Inspect > Interference (0 collisions) and Inspect > Center of Mass, then tune battery bay X-offset if needed so X_CG aligns with hull center of buoyancy."
          ],
          verify: "Export the full AEMS_Catamaran_v1.step + BOM table and verify your final parameters in the Catamaran Co-Design Workbench."
        }
      }
    ]
  }
);
