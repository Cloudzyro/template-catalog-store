// Writes data/catalog.json: the departments, brands and every product in the store.
// It's deterministic: the same seed always gives the same catalog, so the file in
// the repo only changes when you change this script. Run it with `pnpm generate`.
//
// To use your own products instead, skip this script and write data/catalog.json
// yourself (or export it from a spreadsheet) in the same shape.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SEED = 20261125;

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(SEED);
const pick = (list) => list[Math.floor(rand() * list.length)];
const between = (min, max) => min + rand() * (max - min);

// Shelf prices end in .99, .49 or .29, like most hardware stores.
function shelfPrice(value) {
  const whole = Math.max(1, Math.floor(value));
  const cents = value < 10 ? pick([0.49, 0.99, 0.29]) : pick([0.99, 0.99, 0.49]);
  return Math.round((whole + cents) * 100) / 100;
}

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/["']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Fictional brands. Each subcategory draws from a few of them so brand filters mean something.
const BRANDS = {
  ironleaf: "Ironleaf",
  corvid: "Corvid",
  ashgrove: "Ashgrove",
  fenwright: "Fenwright",
  bridgewell: "Bridgewell",
  pell: "Pell & Grange",
  oxbow: "Oxbow Line",
  tallow: "Tallow Home",
  ridgeline: "Pennock",
  quarry: "Quarry Bay",
};

// Departments, subcategories and the products on their shelves.
// Each base product has variants; the price grows with each step.
const DEPARTMENTS = [
  {
    slug: "tools",
    name: "Tools",
    aisle: 1,
    description: "Power tools, hand tools, measuring and storage for the workshop and the building site.",
    subs: [
      {
        slug: "power-tools",
        name: "Power tools",
        brands: ["ironleaf", "corvid", "fenwright"],
        items: [
          { kind: "drill", name: "Cordless drill driver", variants: ["12V", "18V", "18V brushless"], price: 59, step: 1.45, specs: { Chuck: "13 mm keyless", Battery: "Lithium-ion" }, blurb: "Drives screws and bores pilot holes in wood, metal and plasterboard, with a two-speed gearbox and an LED work light." },
          { kind: "saw", name: "Circular saw", variants: ["165 mm", "190 mm"], price: 79, step: 1.35, specs: { "Bevel range": "0 to 50 degrees", Blade: "24-tooth carbide" }, blurb: "Rips plywood and crosscuts studwork timber, with a dust port and a clear sight line to the blade." },
          { kind: "sander", name: "Random orbit sander", variants: ["125 mm", "150 mm"], price: 49, step: 1.3, specs: { Speed: "Variable, 7,000 to 12,000 OPM", "Pad attachment": "Hook and loop" }, blurb: "Smooths bare wood and old finishes without swirl marks, with a sealed switch and a canister for dust." },
          { kind: "battery", name: "Lithium-ion battery pack", variants: ["2.0 Ah", "4.0 Ah", "6.0 Ah"], price: 35, step: 1.4, specs: { Voltage: "18V", "Charge indicator": "3 LEDs" }, blurb: "Fits every tool in the same line, with a fuel gauge on the pack and cells protected against overheating." },
          { kind: "drill", name: "Impact driver", variants: ["1/4 in hex"], price: 89, step: 1, specs: { Torque: "200 Nm", Battery: "Lithium-ion" }, blurb: "Sinks long coach screws and loosens stuck bolts with a fraction of the wrist strain of a drill." },
          { kind: "saw", name: "Jigsaw", variants: ["Corded", "Cordless"], price: 59, step: 1.3, specs: { Stroke: "26 mm", "Blade change": "Tool-free" }, blurb: "Cuts curves, notches and worktop cut-outs in wood, laminate and thin sheet metal." },
        ],
      },
      {
        slug: "hand-tools",
        name: "Hand tools",
        brands: ["ironleaf", "pell", "ridgeline"],
        items: [
          { kind: "hammer", name: "Claw hammer", variants: ["16 oz", "20 oz", "22 oz framing"], price: 15, step: 1.3, specs: { Handle: "Fibreglass", Face: "Smooth" }, blurb: "A balanced head and an anti-vibration grip for a full day of studwork, joinery and stripping out." },
          { kind: "screwdriver", name: "Screwdriver set", variants: ["6 piece", "10 piece", "18 piece"], price: 16, step: 1.45, specs: { Tips: "Pozidriv and slotted", Handle: "Cushioned" }, blurb: "Hardened tips that hold their shape, with magnetised ends for dropping fewer screws." },
          { kind: "wrench", name: "Adjustable spanner", variants: ["150 mm", "200 mm", "250 mm", "300 mm"], price: 11, step: 1.22, specs: { Finish: "Chrome vanadium", Scale: "Metric" }, blurb: "A smooth worm gear and a jaw that stays put under load, with a scale on the head." },
          { kind: "pliers", name: "Pliers set", variants: ["3 piece", "5 piece"], price: 22, step: 1.4, specs: { Includes: "Combination, long nose, side cutters", Grips: "Dual material" }, blurb: "The three pairs most jobs need, with induction-hardened cutting edges." },
          { kind: "screwdriver", name: "Utility knife", variants: ["Folding", "Retractable"], price: 7, step: 1.2, specs: { Blades: "5 spares in handle", Lock: "Thumb slide" }, blurb: "Opens boxes, scores plasterboard and trims carpet, with spare blades stored in the handle." },
        ],
      },
      {
        slug: "measuring",
        name: "Measuring and layout",
        brands: ["ridgeline", "fenwright", "corvid"],
        items: [
          { kind: "tape", name: "Tape measure", variants: ["5 m", "8 m", "10 m"], price: 8, step: 1.35, specs: { Blade: "25 mm wide, nylon coated", Lock: "Thumb lock" }, blurb: "A stiff blade that stands out further before it bends, with metric and imperial marks." },
          { kind: "level", name: "Spirit level", variants: ["600 mm", "1200 mm", "1800 mm"], price: 19, step: 1.45, specs: { Accuracy: "0.5 mm per m", Vials: "3, shock resistant" }, blurb: "A machined edge and vials you can read from across the room, for shelves, doors and decking." },
          { kind: "square", name: "Roofing square", variants: ["180 mm", "300 mm"], price: 8, step: 1.5, specs: { Material: "Cast aluminium", Markings: "Degree and rafter scales" }, blurb: "Marks square and angled cuts quickly and doubles as a saw guide." },
          { kind: "level", name: "Laser level", variants: ["Cross line", "360 degree"], price: 79, step: 1.6, specs: { Range: "15 m", "Self levelling": "Yes" }, blurb: "Projects a level line across a room for hanging cabinets, tile and picture rails." },
          { kind: "tape", name: "Chalk line", variants: ["30 m"], price: 10, step: 1, specs: { Gear: "3 to 1 rewind", Chalk: "Blue, 225 g included" }, blurb: "Snaps a straight line on roofs, floorboards and sheet materials." },
        ],
      },
      {
        slug: "tool-storage",
        name: "Tool storage",
        brands: ["oxbow", "ironleaf", "quarry"],
        items: [
          { kind: "toolbox", name: "Steel toolbox", variants: ["400 mm", "480 mm", "560 mm"], price: 22, step: 1.3, specs: { Latches: "Metal, lockable", Tray: "Removable" }, blurb: "A powder-coated box with a lift-out tray, sized to fit behind a van seat." },
          { kind: "toolbox", name: "Rolling tool chest", variants: ["5 drawer", "8 drawer"], price: 169, step: 1.45, specs: { Slides: "Ball bearing", Castors: "4, two locking" }, blurb: "Drawers that close smoothly under weight, on castors that roll across a garage floor." },
          { kind: "bin", name: "Parts organiser", variants: ["10 bin", "20 bin", "39 bin"], price: 14, step: 1.35, specs: { Bins: "Removable dividers", Lid: "Clear" }, blurb: "Keeps screws, bits and fittings sorted, with a clear lid so you see what's inside." },
          { kind: "toolbox", name: "Canvas tool bag", variants: ["330 mm", "460 mm"], price: 25, step: 1.3, specs: { Pockets: "22 inside and out", Base: "Waterproof" }, blurb: "Wide mouth, stiff sides and a waterproof base for carrying a day's tools." },
        ],
      },
    ],
  },
  {
    slug: "hardware",
    name: "Hardware",
    aisle: 2,
    description: "Screws, fixings, hinges, latches, hooks and brackets, sold by the box or the piece.",
    subs: [
      {
        slug: "fasteners",
        name: "Screws and fixings",
        brands: ["bridgewell", "quarry", "ridgeline"],
        items: [
          { kind: "screws", name: "Wood screws", variants: ["4 x 30 mm, 200 pack", "4 x 50 mm, 200 pack", "5 x 70 mm, 100 pack"], price: 5, step: 1.25, specs: { Drive: "Pozidriv", Coating: "Exterior grade" }, blurb: "Sharp points and deep threads that start without a pilot hole in softwood." },
          { kind: "screws", name: "Plasterboard screws", variants: ["3.5 x 25 mm, 500 pack", "3.5 x 38 mm, 500 pack", "3.5 x 38 mm, 1000 pack"], price: 7, step: 1.6, specs: { Drive: "Phillips PH2", Thread: "Coarse" }, blurb: "Bugle heads that seat just below the paper without tearing it." },
          { kind: "screws", name: "Decking screws", variants: ["4.5 x 50 mm, 250 pack", "4.5 x 65 mm, 500 pack"], price: 10, step: 2.2, specs: { Drive: "Star", Coating: "Green, treated timber rated" }, blurb: "Coated for pressure-treated timber and coloured to blend into the boards." },
          { kind: "anchor", name: "Wall plug kit", variants: ["50 piece", "120 piece"], price: 9, step: 1.6, specs: { Includes: "Wall plugs and screws", Holds: "Up to 11 kg each" }, blurb: "Plastic and self-drill plugs with matching screws, sorted in a case." },
          { kind: "screws", name: "Hex bolts with nuts", variants: ["M6 x 50 mm, 25 pack", "M10 x 80 mm, 10 pack"], price: 5, step: 1.4, specs: { Grade: "8.8", Finish: "Zinc plated" }, blurb: "Bolts, nuts and washers for furniture, brackets and light framing." },
        ],
      },
      {
        slug: "hinges-latches",
        name: "Hinges and latches",
        brands: ["bridgewell", "pell", "tallow"],
        items: [
          { kind: "hinge", name: "Door hinge", variants: ["75 mm, 2 pack", "100 mm, 2 pack", "100 mm, 3 pack"], price: 6, step: 1.25, specs: { Finish: "Satin nickel", Corners: "Square" }, blurb: "Butt hinges with removable pins, matched to standard interior doors." },
          { kind: "hinge", name: "Cabinet hinge", variants: ["Overlay, 2 pack", "Soft close, 2 pack", "Soft close, 10 pack"], price: 6, step: 1.8, specs: { Opening: "105 degrees", Mount: "35 mm cup" }, blurb: "Concealed hinges that adjust in three directions after the door is hung." },
          { kind: "latch", name: "Gate latch", variants: ["Standard", "Self locking"], price: 9, step: 1.6, specs: { Finish: "Black powder coat", Fits: "Gates up to 50 mm thick" }, blurb: "Latches automatically when the gate swings shut, with a pull string for the far side." },
          { kind: "latch", name: "Barrel bolt", variants: ["75 mm", "100 mm", "150 mm"], price: 4, step: 1.3, specs: { Finish: "Antique brass", Includes: "Screws" }, blurb: "A simple slide bolt for cupboards, sheds and garden gates." },
          { kind: "handle", name: "Cupboard handle", variants: ["96 mm, 10 pack", "128 mm, 10 pack", "192 mm, 5 pack"], price: 17, step: 1.15, specs: { Material: "Solid zinc", Finish: "Matte black" }, blurb: "Bar handles that change a kitchen in an afternoon, with screws for 18 mm doors." },
        ],
      },
      {
        slug: "hooks-brackets",
        name: "Hooks and brackets",
        brands: ["quarry", "tallow", "bridgewell"],
        items: [
          { kind: "hook", name: "Utility hook", variants: ["Small, 4 pack", "Large, 2 pack"], price: 8, step: 1.3, specs: { Holds: "Up to 22 kg", Coating: "Vinyl" }, blurb: "Coated hooks for hoses, ladders, bikes and cords on a garage wall." },
          { kind: "bracket", name: "Shelf bracket", variants: ["150 mm, 2 pack", "200 mm, 2 pack", "250 mm, 2 pack"], price: 7, step: 1.25, specs: { Holds: "Up to 55 kg per pair", Finish: "Black" }, blurb: "Steel L brackets for floating a board shelf on studs." },
          { kind: "hook", name: "Coat hook", variants: ["Single", "Double, 2 pack"], price: 6, step: 1.6, specs: { Material: "Cast iron", Finish: "Black" }, blurb: "Heavy hooks for hallways and porches, with screws for wood or wall plugs." },
          { kind: "bracket", name: "Corner brace", variants: ["50 mm, 4 pack", "75 mm, 4 pack"], price: 4, step: 1.3, specs: { Material: "Steel", Finish: "Zinc" }, blurb: "Stiffens corners of frames, drawers and outdoor furniture." },
        ],
      },
    ],
  },
  {
    slug: "paint",
    name: "Paint",
    aisle: 3,
    description: "Interior paint, brushes, rollers and everything for prep and patching.",
    subs: [
      {
        slug: "interior-paint",
        name: "Interior paint",
        brands: ["ashgrove", "tallow"],
        items: [
          { kind: "paintcan", name: "Interior paint, eggshell", variants: ["750 ml", "2.5 litre", "5 litre"], price: 14, step: 2.1, specs: { Coverage: "13 m² per litre", "Dry to touch": "1 hour" }, blurb: "A washable eggshell finish for living rooms and bedrooms, low odour and easy to touch up." },
          { kind: "paintcan", name: "Interior paint, satin", variants: ["750 ml", "2.5 litre"], price: 16, step: 2.4, specs: { Coverage: "13 m² per litre", "Dry to touch": "1 hour" }, blurb: "A soft sheen that stands up to scrubbing in kitchens, bathrooms and hallways." },
          { kind: "paintcan", name: "Ceiling paint, matt", variants: ["2.5 litre", "10 litre"], price: 19, step: 2.9, specs: { Coverage: "12 m² per litre", Finish: "Flat matt" }, blurb: "Goes on tinted and dries white, so you can see where you've rolled." },
          { kind: "paintcan", name: "Primer and sealer", variants: ["750 ml", "2.5 litre"], price: 13, step: 2.3, specs: { "Use on": "Plaster, wood, glossy surfaces", "Recoat": "1 hour" }, blurb: "Seals new plaster and grips glossy surfaces so the topcoat goes on even." },
          { kind: "paintcan", name: "Woodwork paint, satinwood", variants: ["750 ml", "2.5 litre"], price: 18, step: 2.4, specs: { Finish: "Satin", Base: "Water-based alkyd" }, blurb: "Levels out brush marks on doors and skirting and cures hard." },
        ],
      },
      {
        slug: "brushes-rollers",
        name: "Brushes and rollers",
        brands: ["ashgrove", "pell", "oxbow"],
        items: [
          { kind: "brush", name: "Angled sash brush", variants: ["1-1/2 in", "2 in", "2-1/2 in"], price: 7, step: 1.25, specs: { Bristles: "Nylon and polyester", Handle: "Short, beavertail" }, blurb: "Cuts a clean line along ceilings and skirting without tape." },
          { kind: "roller", name: "Roller cover", variants: ["Short pile, 3 pack", "Medium pile, 3 pack"], price: 9, step: 1.15, specs: { Width: "9 in", Fabric: "Woven microfibre" }, blurb: "Holds plenty of paint and leaves a fine, even texture with little spatter." },
          { kind: "roller", name: "Roller frame", variants: ["9 in", "12 in"], price: 6, step: 1.6, specs: { Cage: "5 wire", Handle: "Threaded for poles" }, blurb: "A sturdy frame that spins freely and threads onto an extension pole." },
          { kind: "brush", name: "Paint tray kit", variants: ["7 piece", "10 piece"], price: 12, step: 1.4, specs: { Includes: "Tray, liners, frame, covers, brush", Tray: "Metal" }, blurb: "Everything for painting one room, in one bag." },
          { kind: "roller", name: "Extension pole", variants: ["0.6 to 1.2 m", "1.2 to 2.4 m"], price: 15, step: 1.45, specs: { Material: "Aluminium", Lock: "Twist" }, blurb: "Reaches ceilings and stairwells from the floor, locked at any length." },
        ],
      },
      {
        slug: "prep-patching",
        name: "Prep and patching",
        brands: ["ashgrove", "ridgeline", "quarry"],
        items: [
          { kind: "putty", name: "Putty knife", variants: ["38 mm", "75 mm", "150 mm"], price: 5, step: 1.3, specs: { Blade: "Flexible steel", Handle: "Nylon" }, blurb: "Spreads filler into holes and scrapes off old paint and sealant." },
          { kind: "masking", name: "Masking tape", variants: ["25 mm", "38 mm", "50 mm, 3 pack"], price: 4, step: 1.45, specs: { Length: "50 m per roll", "Clean removal": "14 days" }, blurb: "Sharp lines on walls, trim and glass, and comes off clean for two weeks." },
          { kind: "putty", name: "Ready-mixed filler", variants: ["330 g", "1 kg"], price: 5, step: 2.1, specs: { "Dry time": "30 minutes", Sandable: "Yes" }, blurb: "Fills nail holes and dents in plaster, goes on pink and dries white." },
          { kind: "sandpaper", name: "Sandpaper assortment", variants: ["Fine, 12 sheets", "Mixed, 25 sheets"], price: 8, step: 1.6, specs: { Grits: "120 to 220", Size: "230 x 280 mm" }, blurb: "Cut to size for sanding blocks or wrapped around a dowel for curves." },
          { kind: "masking", name: "Dust sheet", variants: ["3.6 x 2.7 m plastic", "3.6 x 2.7 m cotton twill"], price: 5, step: 3.5, specs: { Thickness: "Medium duty", Reusable: "Cotton twill only" }, blurb: "Covers floors and furniture while you paint." },
        ],
      },
    ],
  },
  {
    slug: "garden",
    name: "Lawn and garden",
    aisle: 4,
    description: "Hand tools, watering and planters for gardens, borders and balconies.",
    subs: [
      {
        slug: "garden-tools",
        name: "Garden hand tools",
        brands: ["oxbow", "fenwright", "pell"],
        items: [
          { kind: "trowel", name: "Hand trowel", variants: ["Standard", "Transplanting"], price: 10, step: 1.15, specs: { Blade: "Stainless steel", Handle: "Ash wood" }, blurb: "A one-piece blade that won't bend in clay, with depth marks for bulbs." },
          { kind: "shears", name: "Bypass secateurs", variants: ["Compact", "Standard", "Ratchet"], price: 14, step: 1.35, specs: { "Cut capacity": "20 mm", Blade: "Carbon steel" }, blurb: "Clean cuts on live stems and branches, with a lock that works one-handed." },
          { kind: "gloves", name: "Garden gloves", variants: ["Small", "Medium", "Large"], price: 9, step: 1, specs: { Palm: "Nitrile coated", Back: "Breathable knit" }, blurb: "A grippy, waterproof palm and a cool back for long days in the borders." },
          { kind: "trowel", name: "Garden spade", variants: ["Border", "Full size"], price: 29, step: 1.3, specs: { Head: "Forged steel", Handle: "D grip" }, blurb: "Edges borders, lifts turf and divides perennials." },
          { kind: "shears", name: "Hedge shears", variants: ["200 mm blades", "250 mm blades"], price: 24, step: 1.25, specs: { Blades: "Wavy edge", Handles: "Telescoping" }, blurb: "Shapes hedges and cuts back ornamental grasses." },
        ],
      },
      {
        slug: "watering",
        name: "Watering",
        brands: ["oxbow", "quarry", "tallow"],
        items: [
          { kind: "hose", name: "Garden hose", variants: ["15 m", "25 m", "30 m"], price: 24, step: 1.3, specs: { Diameter: "12.5 mm", Couplings: "Crush-proof brass" }, blurb: "Stays flexible in the cold and resists kinks." },
          { kind: "wateringcan", name: "Watering can", variants: ["5 litre", "10 litre"], price: 15, step: 1.4, specs: { Material: "Galvanised steel", Rose: "Removable" }, blurb: "A long spout and a fine rose for seedlings and containers." },
          { kind: "sprinkler", name: "Oscillating sprinkler", variants: ["Standard", "With timer"], price: 19, step: 1.8, specs: { Coverage: "Up to 330 m²", Range: "Adjustable" }, blurb: "Waters a rectangle of lawn, with tabs to set width and range." },
          { kind: "sprinkler", name: "Hose nozzle", variants: ["7 pattern", "10 pattern"], price: 8, step: 1.3, specs: { Body: "Metal", Grip: "Soft" }, blurb: "From a mist for seedlings to a jet for muddy boots." },
          { kind: "hose", name: "Soaker hose", variants: ["7.5 m", "15 m"], price: 13, step: 1.6, specs: { Material: "Recycled rubber", Use: "Beds and borders" }, blurb: "Weeps water straight to the roots and saves water in vegetable beds." },
        ],
      },
      {
        slug: "planters-soil",
        name: "Planters and soil",
        brands: ["tallow", "ashgrove", "oxbow"],
        items: [
          { kind: "pot", name: "Glazed planter", variants: ["20 cm", "30 cm", "40 cm"], price: 16, step: 1.55, specs: { Material: "Glazed ceramic", Drainage: "Hole with plug" }, blurb: "A frost-resistant glaze for doorsteps and patios." },
          { kind: "soilbag", name: "Peat-free compost", variants: ["10 litre", "40 litre", "70 litre"], price: 4, step: 1.7, specs: { Feeds: "Up to 3 months", "Use for": "Containers" }, blurb: "A light mix that drains well and holds moisture between waterings." },
          { kind: "soilbag", name: "Raised bed topsoil", variants: ["50 litre"], price: 9, step: 1, specs: { Contains: "Compost and aged bark", "Use for": "Raised beds" }, blurb: "Ready to plant, with compost mixed in for vegetables and herbs." },
          { kind: "pot", name: "Window box", variants: ["60 cm", "90 cm"], price: 19, step: 1.35, specs: { Material: "Recycled resin", Includes: "Brackets" }, blurb: "A lightweight box with a hidden reservoir that waters for a week." },
          { kind: "soilbag", name: "Bark mulch", variants: ["60 litre, natural", "60 litre, dark"], price: 6, step: 1.1, specs: { Material: "Shredded bark", Coverage: "1.2 m² at 5 cm deep" }, blurb: "Holds moisture and keeps weeds down in borders and around trees." },
        ],
      },
    ],
  },
  {
    slug: "home",
    name: "Home",
    aisle: 5,
    description: "Bulbs, lamps, shelving, storage and cleaning supplies for every room.",
    subs: [
      {
        slug: "lighting",
        name: "Lighting",
        brands: ["tallow", "bridgewell", "corvid"],
        items: [
          { kind: "bulb", name: "LED bulb, warm white", variants: ["60W equivalent, 4 pack", "75W equivalent, 4 pack", "100W equivalent, 2 pack"], price: 8, step: 1.25, specs: { "Colour temperature": "2700K", Dimmable: "Yes" }, blurb: "Warm, even light that dims smoothly and lasts for years." },
          { kind: "bulb", name: "LED bulb, daylight", variants: ["60W equivalent, 4 pack", "100W equivalent, 2 pack"], price: 10, step: 1.3, specs: { "Colour temperature": "5000K", Dimmable: "Yes" }, blurb: "Crisp light for garages, workshops and cupboards." },
          { kind: "lamp", name: "Clamp work light", variants: ["215 mm", "265 mm"], price: 13, step: 1.3, specs: { Cable: "1.8 m", Guard: "Steel" }, blurb: "Clamps to a bench, ladder or shelf and points where you need it." },
          { kind: "lamp", name: "Under-cabinet light", variants: ["300 mm", "450 mm", "600 mm"], price: 19, step: 1.25, specs: { Output: "Up to 900 lumens", Switch: "Touch, linkable" }, blurb: "Slim bars that light a worktop evenly and link together on one switch." },
          { kind: "bulb", name: "Motion sensor night light", variants: ["2 pack", "4 pack"], price: 13, step: 1.7, specs: { Power: "Plug-in", Sensor: "Motion and dusk" }, blurb: "Comes on when you walk by at night and stays off in daylight." },
        ],
      },
      {
        slug: "storage-shelving",
        name: "Storage and shelving",
        brands: ["quarry", "tallow", "oxbow"],
        items: [
          { kind: "shelf", name: "Steel shelving unit", variants: ["4 shelf", "5 shelf"], price: 59, step: 1.3, specs: { Holds: "Up to 160 kg per shelf", Assembly: "No tools" }, blurb: "Boltless shelving for garages and sheds that goes together in minutes." },
          { kind: "bin", name: "Storage box", variants: ["45 litre", "70 litre", "100 litre"], price: 8, step: 1.35, specs: { Lid: "Snap-tight", Stackable: "Yes" }, blurb: "Tough boxes with lids that latch and stack without crushing." },
          { kind: "shelf", name: "Wall shelf", variants: ["60 cm", "90 cm"], price: 22, step: 1.3, specs: { Material: "Solid pine", Mount: "Hidden brackets" }, blurb: "A floating shelf with brackets that disappear into the board." },
          { kind: "bin", name: "Cube storage unit", variants: ["3 cube", "6 cube"], price: 28, step: 1.6, specs: { Material: "Laminated board", Holds: "Up to 13 kg per cube" }, blurb: "Cubes for folded clothes, shoes and baskets." },
          { kind: "hook", name: "Over-door rack", variants: ["6 hook", "12 hook"], price: 12, step: 1.4, specs: { Fits: "Doors up to 44 mm", Finish: "Satin nickel" }, blurb: "Adds hanging space to any door, no tools needed." },
        ],
      },
      {
        slug: "cleaning",
        name: "Cleaning",
        brands: ["tallow", "ashgrove", "quarry"],
        items: [
          { kind: "spray", name: "All-purpose cleaner", variants: ["750 ml", "5 litre refill"], price: 3, step: 3.2, specs: { Scent: "Unscented", Safe: "Most sealed surfaces" }, blurb: "Cuts grease on worktops, tiles and appliances without harsh fumes." },
          { kind: "broom", name: "Yard broom", variants: ["45 cm", "60 cm", "90 cm"], price: 17, step: 1.25, specs: { Bristles: "Stiff, outdoor", Handle: "Steel, 1.5 m" }, blurb: "Sweeps garages, driveways and shops." },
          { kind: "bucket", name: "Utility bucket", variants: ["10 litre", "20 litre"], price: 5, step: 1.4, specs: { Material: "Heavy-duty plastic", Handle: "Metal bail" }, blurb: "Mixing, mopping and carrying, with litre marks inside." },
          { kind: "spray", name: "Glass cleaner", variants: ["500 ml", "2 pack"], price: 3, step: 1.8, specs: { Finish: "Streak-free", Ammonia: "None" }, blurb: "Leaves windows and mirrors clear without a film." },
          { kind: "broom", name: "Microfibre mop", variants: ["Standard", "With 3 pads"], price: 21, step: 1.3, specs: { Pad: "Washable", Handle: "Adjustable" }, blurb: "Cleans hard floors with a little water and a washable pad." },
        ],
      },
    ],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    aisle: 6,
    description: "Taps, fittings, pipe and valves, with the parts for a quick repair.",
    subs: [
      {
        slug: "taps",
        name: "Taps and showers",
        brands: ["bridgewell", "fenwright", "corvid"],
        items: [
          { kind: "faucet", name: "Kitchen mixer tap", variants: ["Single lever", "Pull-out"], price: 79, step: 1.45, specs: { Finish: "Stainless", Holes: "1" }, blurb: "A tall spout for big pots, with ceramic cartridges that don't drip." },
          { kind: "faucet", name: "Basin mixer tap", variants: ["Standard", "Tall"], price: 49, step: 1.2, specs: { Finish: "Brushed nickel", Waste: "Click-clack included" }, blurb: "A simple lever tap with the waste included." },
          { kind: "showerhead", name: "Showerhead", variants: ["Fixed", "Handheld"], price: 25, step: 1.6, specs: { Flow: "8 litres a minute", Settings: "5" }, blurb: "Water-saving flow that still feels full, with easy-clean nozzles." },
          { kind: "faucet", name: "Outside tap kit", variants: ["Standard", "Frost-proof"], price: 16, step: 2, specs: { Inlet: "15 mm", Body: "Brass" }, blurb: "An outside tap with a check valve, for the side of the house." },
          { kind: "valve", name: "Tap repair kit", variants: ["Washers and O-rings", "Cartridge"], price: 7, step: 2.6, specs: { Fits: "Most single-lever taps", Includes: "Grease" }, blurb: "Stops a drip without replacing the tap." },
        ],
      },
      {
        slug: "pipe-fittings",
        name: "Pipe and fittings",
        brands: ["bridgewell", "ridgeline", "quarry"],
        items: [
          { kind: "pipe", name: "Push-fit plastic pipe", variants: ["15 mm x 3 m", "15 mm x 25 m", "22 mm x 25 m"], price: 7, step: 3.2, specs: { Rating: "Hot and cold water", Colour: "White" }, blurb: "Flexible supply line that bends around corners with fewer fittings." },
          { kind: "pipe", name: "Waste pipe", variants: ["40 mm x 3 m", "110 mm x 3 m"], price: 5, step: 3.5, specs: { Material: "PVC-U", Use: "Waste and soil" }, blurb: "Rigid pipe for wastes, cut to length with a hacksaw." },
          { kind: "valve", name: "Ball valve", variants: ["15 mm", "22 mm"], price: 9, step: 1.4, specs: { Body: "Lead-free brass", Ends: "Push-fit" }, blurb: "A quarter-turn shutoff that pushes onto copper or plastic pipe." },
          { kind: "pipe", name: "Flexible tap connector", variants: ["Tap, 300 mm", "Toilet, 300 mm", "Appliance, 1.5 m"], price: 6, step: 1.3, specs: { Material: "Braided stainless", Ends: "Compression" }, blurb: "Braided lines that won't burst like old plastic ones." },
          { kind: "valve", name: "PTFE tape", variants: ["12 mm, 3 pack"], price: 3, step: 1, specs: { Length: "12 m per roll", Use: "Water and air lines" }, blurb: "Wrap it on threads for a joint that seals the first time." },
        ],
      },
    ],
  },
];

const tones = {
  tools: ["#2f6f9f", "#b5532a", "#3d7a4f", "#c4862f"],
  hardware: ["#7c838c", "#9a7a3c", "#5a6470"],
  paint: ["#4f7fa8", "#b46a4d", "#6f8f5a", "#c49a3a"],
  garden: ["#4d7f45", "#8a6a3a", "#3f7a72"],
  home: ["#c08a2e", "#5c6f8f", "#9a5b46"],
  plumbing: ["#3f6f8f", "#7c838c", "#4f8a8a"],
};

const categories = [];
const products = [];
const usedSlugs = new Set();

for (const dept of DEPARTMENTS) {
  categories.push({ slug: dept.slug, name: dept.name, parent: null, aisle: dept.aisle, description: dept.description });
  for (const sub of dept.subs) {
    categories.push({ slug: sub.slug, name: sub.name, parent: dept.slug, aisle: dept.aisle, description: null });
    for (const item of sub.items) {
      // Two brands make most products in a subcategory, so the same item can come in two lines.
      const lines = rand() < 0.45 ? [pick(sub.brands)] : [sub.brands[0], sub.brands[1 + Math.floor(rand() * (sub.brands.length - 1))]];
      for (const brandKey of lines) {
        item.variants.forEach((variant, i) => {
          const brand = BRANDS[brandKey];
          const premium = brandKey === sub.brands[0] ? 1.12 : 1;
          const price = shelfPrice(item.price * Math.pow(item.step, i) * premium * between(0.94, 1.06));
          const name = `${item.name}, ${variant}`;
          let slug = slugify(`${brand} ${item.name} ${variant}`);
          while (usedSlugs.has(slug)) slug += "-2";
          usedSlugs.add(slug);
          const id = products.length + 1;
          const rating = Math.round(between(3.4, 4.95) * 10) / 10;
          const reviews = Math.floor(Math.pow(rand(), 2) * 900) + 3;
          const stock = rand() < 0.09 ? 0 : Math.floor(between(2, 60));
          const onSale = rand() < 0.11;
          products.push({
            id,
            slug,
            sku: `${dept.slug.slice(0, 2).toUpperCase()}-${String(dept.aisle)}${String(id).padStart(4, "0")}`,
            name,
            brand,
            price,
            was: onSale ? shelfPrice(price * between(1.15, 1.35)) : null,
            rating,
            reviews,
            stock,
            department: dept.slug,
            category: sub.slug,
            kind: item.kind,
            tone: pick(tones[dept.slug]),
            blurb: item.blurb,
            specs: { Brand: brand, Size: variant, ...item.specs, Warranty: pick(["1 year", "2 years", "3 years", "Lifetime"]) },
            rank: Math.round(rand() * 1000),
          });
        });
      }
    }
  }
}

const brands = [...new Set(products.map((p) => p.brand))].sort();
const out = { generatedWith: { seed: SEED }, categories, brands, products };
const file = fileURLToPath(new URL("../data/catalog.json", import.meta.url));
writeFileSync(file, JSON.stringify(out, null, 1) + "\n");
console.log(`Wrote ${products.length} products in ${categories.length} categories to data/catalog.json`);
