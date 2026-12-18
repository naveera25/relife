import { AnalysisResult, BeforeAfterExample, DiscoveryProject, ProjectCategory } from "../types";

export const HERO_IMAGE = "/src/assets/images/hero_transform_sculpture_1797409697341.jpg";
export const ABOUT_IMAGE = "/src/assets/images/about_studio_craft_1797409699339.jpg";

export const DISCOVERY_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Plastic Reuse",
  "Paper Crafts",
  "Old Clothes",
  "Glass Transformation",
  "Home Decor",
  "DIY Furniture",
];

export const DISCOVERY_PROJECTS: DiscoveryProject[] = [
  {
    id: "fluted-bottle-planter",
    title: "Fluted Self-Watering Planter",
    category: "Plastic Reuse",
    description:
      "Transform clear 1.5L PET bottles into a matte sage architectural planter with a hidden cotton-wick reservoir.",
    difficulty: "Easy",
    estimatedTime: "45 mins",
    sourceItem: "Clear PET Plastic Bottle",
    image: "/src/assets/images/project_planter_after_1797409699081.jpg",
    requiredMaterials: [
      "1–2 rigid PET plastic bottles (cleaned, labels removed)",
      "Craft knife and fine-tooth scissors",
      "Braided cotton cord (20 cm) for wicking",
      "220-grit sandpaper",
      "Matte mineral or chalk spray paint (sage)",
      "Potting soil and small indoor plant",
    ],
    steps: [
      {
        title: "Measure and score the bottle",
        detail:
          "Mark a clean horizontal line 12 cm from the base of the bottle. Use painter's tape as a straight cutting guide around the circumference.",
      },
      {
        title: "Cut and smooth edges",
        detail:
          "Carefully slice along the line with a craft knife, finish with scissors, and lightly sand the rim with 220-grit sandpaper until smooth.",
      },
      {
        title: "Thread the watering wick",
        detail:
          "Pierce a 6 mm hole in the bottle cap, pass the cotton cord halfway through, and invert the top funnel section into the lower reservoir base.",
      },
      {
        title: "Apply matte texture finish",
        detail:
          "In a ventilated outdoor area, mist two thin coats of matte sage mineral paint on the outer sleeve, letting each coat dry for 20 minutes.",
      },
      {
        title: "Plant and hydrate",
        detail:
          "Fill the upper funnel with potting mix around the wick, nestle your plant in, and pour water into the lower chamber.",
      },
    ],
    safetyPrecautions: [
      "Always cut away from your hands on a self-healing mat or stable surface.",
      "Apply any spray coating outdoors or in a well-ventilated workspace.",
      "Sand cut plastic rims thoroughly so edges are never sharp.",
    ],
    environmentalBenefit:
      "Extends the useful lifespan of single-use PET packaging into a durable multi-year home vessel.",
    estimatedWasteSavedKg: 0.12,
  },
  {
    id: "patchwork-denim-tote",
    title: "Architectural Denim Market Tote",
    category: "Old Clothes",
    description:
      "Turn worn-out jeans into a structured, heavy-duty daily tote featuring double-stitched seams and reinforced pockets.",
    difficulty: "Medium",
    estimatedTime: "2 hours",
    sourceItem: "Old Pair of Denim Jeans",
    image: "/src/assets/images/project_tote_after_1797409695066.jpg",
    requiredMaterials: [
      "1 pair of worn or outgrown heavy cotton jeans",
      "Heavy-duty denim sewing thread (cream or ochre)",
      "Denim needle (90/14 or 100/16) or upholstery needle",
      "Fabric shears, pins, and tailor's chalk",
      "2 brass rivets or D-rings (optional)",
    ],
    steps: [
      {
        title: "Deconstruct the denim panels",
        detail:
          "Cut off both legs along the inseam and iron flat. Preserve the rear pockets intact so they can become exterior utility pockets.",
      },
      {
        title: "Compose the patchwork grid",
        detail:
          "Trim rectangular blocks across varying indigo fades to form two 38 × 42 cm front and back tote panels.",
      },
      {
        title: "Stitch and topstitch seams",
        detail:
          "Sew blocks right-sides together with a 1 cm seam allowance, press flat, and topstitch with contrast cream thread for structural rigidity.",
      },
      {
        title: "Box the bottom corners",
        detail:
          "Sew the side and bottom seams, pinch each lower corner into a 10 cm triangle, and stitch across to create a flat standing base.",
      },
      {
        title: "Attach doubled webbing handles",
        detail:
          "Cut two 65 × 8 cm strips from the outer leg seams, fold into sturdy straps, and anchor with box-X stitching at the top rim.",
      },
    ],
    safetyPrecautions: [
      "Use a thimble or heavy denim machine needle when sewing over thick felled seams to prevent needle breakage.",
      "Keep sharp fabric shears closed when not actively cutting.",
    ],
    environmentalBenefit:
      "Diverts cotton textile waste from landfill and reduces demand for newly dyed canvas fibers.",
    estimatedWasteSavedKg: 0.68,
  },
  {
    id: "amber-jar-lamp",
    title: "Amber Glass Filament Table Lamp",
    category: "Glass Transformation",
    description:
      "Repurpose a ribbed kitchen or apothecary glass jar into a warm, dimmable bedside lamp with brushed brass hardware.",
    difficulty: "Medium",
    estimatedTime: "1.5 hours",
    sourceItem: "Ribbed Glass Jar",
    image: "/src/assets/images/project_lamp_after_1797409696855.jpg",
    requiredMaterials: [
      "1 clean thick-walled glass jar with metal lid",
      "Pre-wired UL/CE-certified Edison lamp socket kit with plug",
      "Warm LED filament bulb (max 4–6W)",
      "Linen drum lampshade (optional)",
      "Drill with step bit for metal lid, center punch",
      "Protective eyewear and work gloves",
    ],
    steps: [
      {
        title: "Clean and degrease the jar",
        detail:
          "Soak the jar in warm soapy water to remove labels and adhesive residue, then dry completely.",
      },
      {
        title: "Drill the socket mount in the lid",
        detail:
          "Clamp the metal lid securely on scrap wood, mark the exact center, and drill a hole matching your threaded lamp nipple diameter.",
      },
      {
        title: "Mount the certified socket assembly",
        detail:
          "Feed the pre-wired cord through the lid washer and locknut, tightening firmly so the socket sits plumb inside or atop the jar.",
      },
      {
        title: "Add a cord strain relief",
        detail:
          "Fit a rubber grommet around any metal pass-through hole so the cord insulation never rubs against raw sheet metal.",
      },
      {
        title: "Install low-heat LED bulb & test",
        detail:
          "Screw in a cool-running 4W warm LED filament bulb, attach the shade if desired, and test with the inline switch.",
      },
    ],
    safetyPrecautions: [
      "Only use a cool-running LED bulb inside enclosed glass jars—never high-wattage incandescent bulbs.",
      "Use a pre-wired certified lamp kit and rubber grommets on metal lids to protect electrical insulation.",
      "Wear eye protection and clamp the lid firmly while drilling.",
    ],
    environmentalBenefit:
      "Transforms heavy glass packaging into a functional lighting fixture without energy-intensive glass remelting.",
    estimatedWasteSavedKg: 0.45,
  },
  {
    id: "tiered-cardboard-organizer",
    title: "Tiered Kraft Desk Organizer",
    category: "Paper Crafts",
    description:
      "Layer shipping corrugated boxes with matte sage paper wraps into a crisp, durable studio organizer.",
    difficulty: "Easy",
    estimatedTime: "1 hour",
    sourceItem: "Corrugated Cardboard Shipping Box",
    image: "/src/assets/images/project_organizer_after_1797409696996.jpg",
    requiredMaterials: [
      "2 sturdy corrugated cardboard boxes (double-wall preferred)",
      "Metal straightedge ruler and sharp utility knife",
      "PVA white craft glue or wood glue",
      "Matte sage craft paper or leftover gift wrap",
      "Painter's tape or binder clips for clamping",
    ],
    steps: [
      {
        title: "Draft tiered compartment templates",
        detail:
          "Sketch 3 stepped heights (14 cm pen bay, 9 cm notebook tray, 4 cm sticky-note well) over a 24 × 18 cm base plate.",
      },
      {
        title: "Cut perpendicular to the flutes",
        detail:
          "Score cleanly against a metal ruler in 3 light passes rather than one heavy pass for crisp, uncrushed corrugated edges.",
      },
      {
        title: "Laminate thick base and walls",
        detail:
          "Glue two cardboard layers together for the base and outer side walls, clamping with binder clips until cured.",
      },
      {
        title: "Wrap exterior surfaces",
        detail:
          "Adhere matte sage paper onto the outer panels while leaving the raw corrugated edges exposed for a warm architectural contrast.",
      },
      {
        title: "Assemble and seal",
        detail:
          "Join dividers with PVA glue, square corners with painter's tape for 30 minutes, and finish with water-based matte sealer.",
      },
    ],
    safetyPrecautions: [
      "Always use a metal straightedge—never plastic—when guiding a utility blade so the blade cannot jump.",
      "Change dull blades frequently to avoid forcing cuts.",
    ],
    environmentalBenefit:
      "Replaces molded plastic desktop trays by upcycling post-delivery corrugated fiberboard.",
    estimatedWasteSavedKg: 0.55,
  },
  {
    id: "woven-magazine-basket",
    title: "Rolled Paper & Newspaper Woven Tray",
    category: "Paper Crafts",
    description:
      "Roll discarded kraft mailers and newspapers into tight reed-like tubes and weave a sturdy tabletop catchall.",
    difficulty: "Medium",
    estimatedTime: "2 hours",
    sourceItem: "Old Newspapers & Kraft Mailers",
    illustrationKey: "paper",
    requiredMaterials: [
      "20–30 sheets of newspaper or kraft packing paper",
      "Wooden skewer (3 mm) for rolling tubes",
      "Glue stick and PVA glue",
      "Cardboard circle base (24 cm diameter)",
      "Water-based matte varnish",
    ],
    steps: [
      {
        title: "Slice paper into uniform strips",
        detail: "Cut sheets lengthwise into 8 cm wide strips for consistent reed thickness.",
      },
      {
        title: "Roll tight structural tubes",
        detail:
          "Roll each strip diagonally around a skewer at a 30-degree angle, sealing the final corner tip with glue.",
      },
      {
        title: "Anchor vertical spoke reeds",
        detail:
          "Glue an odd number (15) of paper tubes evenly radiating from a double-layered cardboard base disc.",
      },
      {
        title: "Weave the basket walls",
        detail:
          "Fold spokes upright and weave working tubes over-and-under, joining new tubes by telescoping ends with a drop of glue.",
      },
      {
        title: "Finish rim and seal",
        detail:
          "Fold remaining spoke ends neatly into the weave and brush two coats of matte water-based varnish for stiffness.",
      },
    ],
    safetyPrecautions: [
      "Ensure water-based varnish is dry and cured in a ventilated room before placing near textiles.",
    ],
    environmentalBenefit:
      "Turns short-lived paper print waste into a rigid, woven storage basket.",
    estimatedWasteSavedKg: 0.4,
  },
  {
    id: "crate-side-table",
    title: "Modular Reclaimed Crate Side Table",
    category: "DIY Furniture",
    description:
      "Join salvaged wooden produce crates with dowel pins and linseed oil into a minimal architectural side table.",
    difficulty: "Challenging",
    estimatedTime: "3 hours",
    sourceItem: "Salvaged Wooden Crates",
    illustrationKey: "furniture",
    requiredMaterials: [
      "2 sturdy wooden fruit or wine crates",
      "120-grit and 220-grit sandpaper",
      "Wood glue and 4 short furniture bolts with washers",
      "Natural boiled linseed oil or beeswax finish",
      "4 felt floor pads",
    ],
    steps: [
      {
        title: "Inspect and tighten loose slats",
        detail: "Remove protruding staples or nails and reinforce loose joints with wood glue.",
      },
      {
        title: "Sand surfaces smooth",
        detail:
          "Sand first with 120-grit along the grain to lift splinters, then finish with 220-grit for a satin touch.",
      },
      {
        title: "Configure and bolt stack",
        detail:
          "Position crates in an L-configuration for open book storage, clamp together, and fasten with 4 countersunk bolts.",
      },
      {
        title: "Nourish the timber",
        detail:
          "Wipe away all sawdust and rub a thin coat of beeswax or linseed oil into the grain.",
      },
      {
        title: "Apply floor protection",
        detail: "Attach dense felt pads to the underside before placing beside a sofa or bed.",
      },
    ],
    safetyPrecautions: [
      "Wear a dust mask and eye protection when sanding reclaimed timber.",
      "Rags soaked in linseed oil must be soaked in water and laid flat outdoors to dry before disposal.",
    ],
    environmentalBenefit:
      "Rescues untreated shipping timber from single-use disposal and avoids particleboard furniture adhesives.",
    estimatedWasteSavedKg: 3.4,
  },
  {
    id: "ceramic-vessel-candle-tray",
    title: "Twine & Bottle Sculptural Vase Trio",
    category: "Home Decor",
    description:
      "Elevate mismatched sauce bottles with wrapped natural jute cord and matte earth tones for sculptural shelf styling.",
    difficulty: "Easy",
    estimatedTime: "50 mins",
    sourceItem: "Mismatched Glass Sauce Bottles",
    illustrationKey: "decor",
    requiredMaterials: [
      "3 glass bottles of varying heights",
      "Natural jute twine or linen cord",
      "Hot glue gun or clear craft adhesive",
      "Baking soda + matte acrylic paint (for textured plaster finish)",
      "Dried botanical stems",
    ],
    steps: [
      {
        title: "Strip labels completely",
        detail: "Soak bottles in warm water with baking soda and wipe dry.",
      },
      {
        title: "Mix faux-stone plaster paint",
        detail:
          "Stir 1 tablespoon of baking soda into 3 tablespoons of sage or cream acrylic paint until velvety.",
      },
      {
        title: "Coat two vessels",
        detail: "Brush crisscrossing strokes onto two bottles for an organic ceramic-like texture.",
      },
      {
        title: "Wrap the accent bottle",
        detail:
          "Coil natural jute cord tightly around the neck and shoulder of the third bottle, dabbing tiny dots of adhesive every few turns.",
      },
      {
        title: "Style as an odd-numbered trio",
        detail: "Arrange with dried eucalyptus or olive branches in indirect window light.",
      },
    ],
    safetyPrecautions: [
      "Use low-temperature hot glue settings or wear finger protectors when pressing twine onto warm adhesive.",
    ],
    environmentalBenefit:
      "Gives mixed-color food glass an immediate interior decor second life with minimal energy input.",
    estimatedWasteSavedKg: 0.75,
  },
  {
    id: "hdpe-pegboard-cups",
    title: "Studio Utility Wall Pods",
    category: "Plastic Reuse",
    description:
      "Shape heavy HDPE detergent or milk jugs into angled wall-mounted craft and hardware organizers.",
    difficulty: "Easy",
    estimatedTime: "35 mins",
    sourceItem: "HDPE Plastic Jugs",
    illustrationKey: "plastic",
    requiredMaterials: [
      "2–3 heavy HDPE jugs (rinsed thoroughly)",
      "Permanent marker and utility shears",
      "Hole punch or awl",
      "220-grit sandpaper",
      "Pegboard hooks or small mounting screws",
    ],
    steps: [
      {
        title: "Rinse and air-dry completely",
        detail: "Wash out any residual soap or liquid and allow 24 hours to dry.",
      },
      {
        title: "Sketch an angled scoop profile",
        detail:
          "Draw a high back wall (18 cm) sloping cleanly down to a low front lip (8 cm) for easy hand access.",
      },
      {
        title: "Cut and round all corners",
        detail:
          "Trim with heavy shears, curving every corner slightly and sanding edges smooth.",
      },
      {
        title: "Punch mounting holes",
        detail: "Punch two reinforced holes 2 cm below the top back edge.",
      },
      {
        title: "Mount and organize",
        detail: "Hang on pegboard hooks to store brushes, shears, screws, or garden twine.",
      },
    ],
    safetyPrecautions: [
      "Only reuse jugs that held mild household liquids (water, milk, mild detergent)—never automotive or hazardous chemicals.",
    ],
    environmentalBenefit:
      "Turns rigid #2 HDPE plastic into long-lasting workshop storage bins.",
    estimatedWasteSavedKg: 0.28,
  },
];

export const BEFORE_AFTER_EXAMPLES: BeforeAfterExample[] = [
  {
    id: "ba-bottle",
    beforeLabel: "Discarded 1.5L PET Bottle",
    afterLabel: "Fluted Self-Watering Planter",
    beforeMaterial: "Clear Polyethylene Terephthalate (#1)",
    beforeWeight: "~38 g single-use bottle",
    afterUsage: "Indoor botanical planter with capillary wick",
    afterImage: "/src/assets/images/project_planter_after_1797409699081.jpg",
    beforeKey: "bottle",
    linkedProjectId: "fluted-bottle-planter",
  },
  {
    id: "ba-jeans",
    beforeLabel: "Worn-Out Cotton Jeans",
    afterLabel: "Patchwork Architectural Tote",
    beforeMaterial: "100% Indigo Twill Cotton Denim",
    beforeWeight: "~680 g retired garment",
    afterUsage: "Structured everyday market & laptop carryall",
    afterImage: "/src/assets/images/project_tote_after_1797409695066.jpg",
    beforeKey: "jeans",
    linkedProjectId: "patchwork-denim-tote",
  },
  {
    id: "ba-jar",
    beforeLabel: "Empty Ribbed Glass Jar",
    afterLabel: "Warm Brass Filament Lamp",
    beforeMaterial: "Amber Soda-Lime Packaging Glass",
    beforeWeight: "~450 g kitchen jar",
    afterUsage: "Ambient bedside table lamp with 4W warm LED",
    afterImage: "/src/assets/images/project_lamp_after_1797409696855.jpg",
    beforeKey: "jar",
    linkedProjectId: "amber-jar-lamp",
  },
  {
    id: "ba-cardboard",
    beforeLabel: "Collapsed Shipping Box",
    afterLabel: "Tiered Studio Desk Organizer",
    beforeMaterial: "Double-Wall Corrugated Kraft Fiberboard",
    beforeWeight: "~550 g delivery carton",
    afterUsage: "3-tier modular stationery and notebook station",
    afterImage: "/src/assets/images/project_organizer_after_1797409696996.jpg",
    beforeKey: "cardboard",
    linkedProjectId: "tiered-cardboard-organizer",
  },
];

export const SAMPLE_DEMO_ANALYSIS: AnalysisResult = {
  objectName: "Clear Ribbed PET Water Bottle (500 ml)",
  material: "Clear Polyethylene Terephthalate (#1 PET) + HDPE Cap",
  conditionSummary:
    "Intact transparent cylindrical shell with structural horizontal ribs—ideal for slicing into modular planters, propagation stations, or drip irrigators.",
  estimatedWeightKg: 0.04,
  ideas: [
    {
      id: "sample-prop-station",
      title: "Suspended Hydroponic Propagation Terrarium",
      tagline: "Turns the upper dome and lower cylinder into a misty, self-contained plant propagation chamber.",
      difficulty: "Easy",
      estimatedTime: "30 mins",
      requiredMaterials: [
        "1 clear PET bottle",
        "Fine scissors & hole punch",
        "Cotton twine or leather cord",
        "Activated charcoal & pebbles",
        "Plant cutting (pothos or monstera)",
      ],
      steps: [
        {
          title: "Clean and remove label glue",
          detail: "Wash in warm soapy water and rub off residual adhesive with a drop of cooking oil.",
        },
        {
          title: "Slice at the upper shoulder",
          detail: "Cut cleanly two-thirds up the bottle so the top dome lifts off like a cloche lid.",
        },
        {
          title: "Layer drainage pebbles",
          detail: "Add 2 cm of washed gravel and a pinch of horticultural charcoal to keep water fresh.",
        },
        {
          title: "Insert cutting and suspend",
          detail: "Punch two side holes near the upper rim, thread twine, and hang in bright indirect light.",
        },
      ],
      safetyPrecautions: [
        "Smooth cut plastic rims by briefly pressing them against warm (not melting) parchment paper on a low-heat iron, or sand lightly.",
      ],
      environmentalBenefit:
        "Keeps lightweight #1 PET out of waste streams while supporting indoor propagation without buying new plastic nursery pots.",
      estimatedWasteSavedKg: 0.04,
    },
    {
      id: "sample-herb-drip",
      title: "Precision Slow-Release Garden Drip Cone",
      tagline: "Converts the bottle neck and cap into a buried gravity-fed root irrigator for balcony planters.",
      difficulty: "Easy",
      estimatedTime: "15 mins",
      requiredMaterials: [
        "1 PET bottle with screw cap",
        "Pushpin or 1.5 mm nail",
        "Scissors",
      ],
      steps: [
        {
          title: "Puncture micro-drip holes",
          detail: "Make 2 tiny pinholes in the screw cap and 1 tiny air-intake pinhole in the bottle base.",
        },
        {
          title: "Fill and bury neck-down",
          detail: "Fill with water, screw the cap on, and press the neck 8 cm deep beside thirsty balcony herbs.",
        },
        {
          title: "Calibrate flow rate",
          detail: "Loosen the cap by a quarter turn if soil dries too fast, or tighten for slower multi-day hydration.",
        },
      ],
      safetyPrecautions: ["Keep fingers clear of the opposite side when piercing the plastic cap with a pin."],
      environmentalBenefit: "Reduces household water evaporation while repurposing a bottle without paints or adhesives.",
      estimatedWasteSavedKg: 0.04,
    },
    {
      id: "sample-yarn-dispenser",
      title: "Dust-Free Twine & Yarn Studio Dispenser",
      tagline: "Creates a clear protective dome that feeds twine or yarn smoothly without tangling.",
      difficulty: "Medium",
      estimatedTime: "25 mins",
      requiredMaterials: [
        "1 clean PET bottle",
        "Craft knife & sand paper",
        "Masking tape or decorative paper strip",
      ],
      steps: [
        {
          title: "Cut an access hinge near the base",
          detail: "Slice three-quarters around the lower third so a spool slips easily inside.",
        },
        {
          title: "Thread through the bottle neck",
          detail: "Pull the twine tail cleanly out the smooth factory-molded bottle neck.",
        },
        {
          title: "Seal and label",
          detail: "Tape the base seam neatly closed with masking tape and keep on your workbench.",
        },
      ],
      safetyPrecautions: ["Trim or sand any sharp plastic corner created at the hinge cut."],
      environmentalBenefit: "Replaces single-purpose plastic craft organizers using zero virgin materials.",
      estimatedWasteSavedKg: 0.04,
    },
  ],
};
