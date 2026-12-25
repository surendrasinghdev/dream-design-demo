export type Photo = { src: string; alt: string };
export type Service = {
  slug: string; title: string; short: string; job: string; headline: string; intro: string; cover: Photo; photos: Photo[];
  includes: string[]; guideTitle: string; guide: { title: string; text: string }[]; faq: { q: string; a: string }[];
  review?: { text: string; name: string; source: string };
};

export const services: Service[] = [
  {
    slug: "countertops", title: "Countertops", short: "Granite, quartz and marble", job: "Countertops",
    headline: "Stone countertops, cut and fitted to your room",
    intro: "A new top changes a kitchen faster than anything else in it. Kyle and his crew cut, polish and fit granite, quartz and marble for kitchens, islands, vanities and bars.",
    cover: { src: "top-sink", alt: "Speckled gray and white countertop with an undermount steel sink" },
    photos: [
      { src: "top-gray", alt: "Gray veined countertop over natural wood cabinets" },
      { src: "top-slab", alt: "Close-up of dark stone with gold veins and a rough edge" },
      { src: "top-wet-bar", alt: "Wet bar with a stone top and a small steel sink" },
    ],
    includes: ["Kitchen counters and islands", "Bathroom vanity tops", "Bar tops", "Matching stone backsplashes", "Sink cutouts and polished edges"],
    guideTitle: "Granite, quartz or marble?",
    guide: [
      { title: "Granite", text: "Natural stone, so every slab is different. It handles heat well and needs sealing from time to time." },
      { title: "Quartz", text: "Made from crushed stone and resin. It never needs sealing. Put a trivet under hot pans." },
      { title: "Marble", text: "Soft veins and a classic look. Lemon juice and wine can leave marks, so it suits careful cooks and bathrooms." },
    ],
    faq: [
      { q: "Can I keep my cabinets and only change the tops?", a: "Often, yes. The cabinets need to be level and strong enough to carry the stone. We check that when we measure." },
      { q: "Which stone is easiest to live with?", a: "Quartz asks for the least care. Tell us how you cook and we will point you to one." },
    ],
    review: { text: "Kyle installed new butcher block countertops for us and did an amazing job. I would definitely recommend to others.", name: "Courtney Wright", source: "Google" },
  },
  {
    slug: "custom-cabinets", title: "Custom cabinets", short: "Built for your wall, not a catalog", job: "Cabinets",
    headline: "Cabinets built around the way you use the room",
    intro: "Stock cabinets leave gaps and wasted corners. Custom ones fit the wall you have, from full kitchens and pantries to a single vanity.",
    cover: { src: "cabinets-chevron", alt: "Kitchen cabinets with wood doors laid in a chevron pattern" },
    photos: [
      { src: "cabinets-pantry", alt: "Tall white pantry cabinets beside a drawer base" },
      { src: "kitchen-herringbone", alt: "White and gray shaker cabinets with a herringbone backsplash" },
      { src: "doors-barn", alt: "Tall doors made from mixed wood in a chevron pattern" },
    ],
    includes: ["Kitchen cabinets and islands", "Pantries and tall storage", "Bathroom vanities", "Special doors and wood patterns", "Handles, hinges and drawers"],
    guideTitle: "Three things to decide first",
    guide: [
      { title: "Door style", text: "Shaker doors suit most homes. Raised panels feel traditional. Patterned wood makes the cabinets the main feature." },
      { title: "Color", text: "White opens up a small room. Gray hides wear. Two colors, light above and darker below, sit between them." },
      { title: "Storage", text: "Think about what you reach for daily. Deep drawers beat low shelves for pots and pans." },
    ],
    faq: [
      { q: "Do you fit the countertops too?", a: "Yes. The same crew does both, so the tops are made for the cabinets that are really there." },
      { q: "Do you reconnect the sink and appliances?", a: "A customer on HomeGuide describes the crew disconnecting and reconnecting theirs. Tell us what you have and we will include it in the plan." },
    ],
    review: { text: "New cabinets fit within existing floor and wall spaces with little or no modifications and were done without additional cost.", name: "Steven B.", source: "HomeGuide" },
  },
  {
    slug: "cabinet-refacing", title: "Cabinet refacing", short: "New doors and finish, same boxes", job: "Cabinet refacing",
    headline: "Keep good cabinets and give them a new face",
    intro: "If the boxes are solid, you may not need new cabinets at all. New doors, a new finish and new hardware can make an old kitchen look new for less than a full replacement.",
    cover: { src: "cabinets-gray", alt: "Kitchen with gray finished cabinets and speckled countertops" },
    photos: [
      { src: "doors-blue", alt: "Blue painted cabinet doors with stone knobs" },
      { src: "doors-chevron", alt: "New chevron wood cabinet doors laid out before fitting" },
      { src: "cabinets-gray-range", alt: "Gray cabinets around a black range" },
    ],
    includes: ["New doors and drawer fronts", "Painting or staining the boxes", "New handles and hinges", "Small repairs", "New countertops at the same time, if you want them"],
    guideTitle: "Reface or replace?",
    guide: [
      { title: "Reface", text: "The boxes are square, dry and solid, and the layout works for you. You only dislike how they look." },
      { title: "Replace", text: "Boxes are swollen, sagging or water damaged, or you want to move the sink, range or walls." },
      { title: "Mix", text: "Reface most of the kitchen and add one new piece, such as an island or a pantry." },
    ],
    faq: [
      { q: "How do I know if my cabinets are worth keeping?", a: "Open a few doors and look for soft wood, sagging shelves and loose joints, mainly under the sink. We check the same things when we visit." },
      { q: "Can I change the color completely?", a: "Yes. Dark to light and light to dark both work, with the right preparation." },
    ],
  },
  {
    slug: "kitchen-remodeling", title: "Kitchen remodeling", short: "The whole room, one crew", job: "Kitchen",
    headline: "A new kitchen without juggling five contractors",
    intro: "Cabinets, tops, backsplash and floor all depend on each other. When one crew does them, the measurements match and you have one number to call.",
    cover: { src: "kitchen-island", alt: "White kitchen with a two-level island and wood floor" },
    photos: [
      { src: "kitchen-cabin", alt: "Cabin kitchen with a stone island and dark wood cabinets" },
      { src: "kitchen-black-tops", alt: "White cabinets with dark countertops and a steel dishwasher" },
      { src: "kitchen-beams", alt: "Kitchen with white cabinets, ceiling beams and pendant lights" },
    ],
    includes: ["Cabinets, new or refaced", "Stone countertops", "Tile backsplash", "Flooring", "Islands and extra counter space"],
    guideTitle: "Where to put your money",
    guide: [
      { title: "Start with the layout", text: "Keeping the sink and range where they are saves a lot of work. Move them only if the room really needs it." },
      { title: "Spend on what you touch", text: "Counters, drawers and the faucet get used every day. You will notice good ones." },
      { title: "Save on the boxes", text: "If your cabinets are sound, refacing leaves more of the budget for stone and tile." },
    ],
    faq: [
      { q: "Can I do the kitchen in stages?", a: "Yes. Cabinets come first, then tops, then backsplash. Tell us your budget and we will suggest an order." },
      { q: "What should I have ready before you visit?", a: "A few photos, a rough budget and a list of what annoys you about the kitchen now." },
    ],
    review: { text: "My kitchen was old and outdated (think harvest gold stove) and now it is my favorite room in the whole house.", name: "Rebecca Wooden", source: "Google" },
  },
  {
    slug: "bathroom-remodeling", title: "Bathroom remodeling", short: "Showers, vanities and tile", job: "Bathroom",
    headline: "Bathrooms with tile, stone and storage that fit",
    intro: "A bathroom is a small room with a lot going on. The crew handles the tiled shower, the vanity, the stone top and the floor together.",
    cover: { src: "bath-shower", alt: "Walk-in shower with marble-look tile and a mosaic band" },
    photos: [
      { src: "bath-blue", alt: "Blue vanity with a stone top and a white vessel sink" },
      { src: "bath-cabin", alt: "Cabin bathroom with a double vanity and a glass shower door" },
      { src: "bath-gray-vanity", alt: "Gray vanity with a veined stone top" },
    ],
    includes: ["Walk-in and tiled showers", "Vanities and stone tops", "Wall and floor tile", "Glass shower doors", "Built-in shelves and benches"],
    guideTitle: "Small choices that matter",
    guide: [
      { title: "Tile size", text: "Large wall tiles mean fewer grout lines to clean. Small floor tiles give your feet more grip." },
      { title: "Shower or tub", text: "A walk-in shower makes a small bathroom feel bigger. Keep one tub in the house if you have young children." },
      { title: "Vanity storage", text: "Drawers hold more than a cupboard with a pipe through it. Measure what you need to store." },
    ],
    faq: [
      { q: "Can you match an existing tile?", a: "Sometimes. Older tiles go out of production, so a contrasting band often looks better than a near match." },
      { q: "Do you do half baths and small jobs?", a: "Tell us what you need. A new vanity and top is a common place to start." },
    ],
    review: { text: "We first hired him to redo our master bathroom. He did such a great job that we hired him again to update our other 2 bathrooms.", name: "Janalee C.", source: "Thumbtack" },
  },
  {
    slug: "tile-and-flooring", title: "Tile and flooring", short: "Floors, walls and backsplashes", job: "Tile or flooring",
    headline: "Floors and tile that finish the room",
    intro: "Good flooring ties a kitchen, hall and bath together. The crew lays wood-look floors and sets tile on floors, showers and backsplashes.",
    cover: { src: "floor-kitchen", alt: "Kitchen with a dark wood-look floor" },
    photos: [
      { src: "floor-dining", alt: "Dark wood-look flooring running through a dining area" },
      { src: "floor-wood-look", alt: "Wood-look floor below oak cabinets and white countertops" },
      { src: "bath-tile", alt: "Marble-look wall tile with a blue and gray mosaic band" },
    ],
    includes: ["Wood-look and hard flooring", "Tile floors", "Kitchen backsplashes", "Shower walls and floors", "Mosaic bands and patterns"],
    guideTitle: "Pick the floor for the room",
    guide: [
      { title: "Kitchens", text: "Spills and dropped pans are normal. Choose something you can wipe and that hides crumbs until evening." },
      { title: "Bathrooms", text: "Water is the main concern. Tile is the safe choice, with a texture that is not slippery." },
      { title: "Living areas", text: "Running one floor through several rooms makes a house feel larger." },
    ],
    faq: [
      { q: "Can new flooring go over the old one?", a: "It depends on how flat, dry and solid the old floor is. We look at it before giving a price." },
      { q: "Should floors go in before or after cabinets?", a: "It depends on the floor. Because one crew does both, the order gets planned for you." },
    ],
    review: { text: "Kyle worked with us and found us the best flooring for the best price.", name: "Carly Kline", source: "Google" },
  },
  {
    slug: "decks-and-additions", title: "Decks and additions", short: "More room, inside or out", job: "Deck or addition",
    headline: "More room, inside or out",
    intro: "Sometimes the house needs more space, not a new finish. The crew builds decks, railings, porch roofs and room additions.",
    cover: { src: "deck-porch", alt: "Raised deck with white railings, stairs and a porch roof" },
    photos: [
      { src: "addition-framing", alt: "Room addition during framing, beside the water" },
      { src: "deck-log-rail", alt: "Log-style porch railing on a cabin" },
      { src: "loft-rail", alt: "Wood railing on a cabin loft and stairs" },
    ],
    includes: ["New decks and stairs", "Railings, indoors and out", "Porch and deck roofs", "Room additions", "Repairs to tired decks"],
    guideTitle: "Before you build",
    guide: [
      { title: "Sun and shade", text: "Stand where the deck will go at the time you would use it. A roof may matter more than extra floor." },
      { title: "Permits", text: "Decks and additions often need one. Ask about it early, because it affects the start date." },
      { title: "The way in", text: "The door and the steps decide how much a deck gets used. Plan those first." },
    ],
    faq: [
      { q: "Can you add a roof to a deck I already have?", a: "Often, if the frame and footings can carry it. We need to see the deck first." },
      { q: "Can an addition match my house?", a: "That is the aim. Bring photos of the outside so we can talk about siding and roof lines." },
    ],
  },
];

export const jobTypes = [...services.map((s) => s.job), "Something else"];

export const slides = [
  { photo: "slide-cabinets", href: "/services/custom-cabinets/", label: "Cabinets", title: "New countertops and cabinets, done by one crew", text: "A US veteran-owned shop in Knoxville, Tennessee.", alt: "White shaker cabinets, gray stone tops and a dark herringbone backsplash" },
  { photo: "slide-kitchen", href: "/services/kitchen-remodeling/", label: "Kitchens", title: "Kitchens remodeled from floor to ceiling", text: "Cabinets, stone, tile and floors from the same people.", alt: "White kitchen with a two-level island and a wood floor" },
  { photo: "slide-bath", href: "/services/bathroom-remodeling/", label: "Bathrooms", title: "Tiled showers and new vanities", text: "Tile, stone tops and storage planned together.", alt: "Wood-paneled bathroom with a double vanity and a black-framed glass shower" },
  { photo: "slide-gray", href: "/services/cabinet-refacing/", label: "Refacing", title: "Good cabinets deserve a second life", text: "New doors and a new finish can cost less than starting over.", alt: "Kitchen with refinished gray cabinets and speckled countertops" },
  { photo: "slide-deck", href: "/services/decks-and-additions/", label: "Decks", title: "Decks, porches and room to grow", text: "More space, inside or out.", alt: "Raised deck with white railings and a porch roof" },
];

export const work: (Photo & { type: "Kitchens" | "Cabinets" | "Countertops" | "Bathrooms" | "Floors" | "Outdoors" })[] = [
  { src: "kitchen-island", alt: "White kitchen with a two-level island", type: "Kitchens" },
  { src: "cabinets-chevron", alt: "Chevron wood cabinet doors", type: "Cabinets" },
  { src: "bath-shower", alt: "Walk-in shower with a mosaic band", type: "Bathrooms" },
  { src: "kitchen-herringbone", alt: "Shaker cabinets, herringbone backsplash", type: "Kitchens" },
  { src: "bath-blue", alt: "Blue vanity with a vessel sink", type: "Bathrooms" },
  { src: "top-sink", alt: "Speckled countertop and steel sink", type: "Countertops" },
  { src: "kitchen-cabin", alt: "Cabin kitchen with a stone island", type: "Kitchens" },
  { src: "deck-porch", alt: "Raised deck with a porch roof", type: "Outdoors" },
  { src: "cabinets-gray", alt: "Gray cabinets, speckled countertops", type: "Cabinets" },
  { src: "kitchen-white-black", alt: "White cabinets, black countertops", type: "Kitchens" },
  { src: "top-slab", alt: "Dark stone with gold veins", type: "Countertops" },
  { src: "floor-dining", alt: "Dark wood-look floor", type: "Floors" },
  { src: "bath-cabin", alt: "Double vanity and glass shower", type: "Bathrooms" },
  { src: "top-wet-bar", alt: "Wet bar with a stone top", type: "Countertops" },
  { src: "doors-barn", alt: "Tall chevron wood doors", type: "Cabinets" },
  { src: "kitchen-black-tops", alt: "White kitchen with dark tops", type: "Kitchens" },
  { src: "deck-log-rail", alt: "Log-style porch railing", type: "Outdoors" },
  { src: "bath-gray-vanity", alt: "Gray vanity with a veined top", type: "Bathrooms" },
  { src: "floor-wood-look", alt: "Wood-look kitchen floor", type: "Floors" },
  { src: "top-gray", alt: "Gray veined countertop", type: "Countertops" },
  { src: "addition-framing", alt: "Room addition during framing", type: "Outdoors" },
];
