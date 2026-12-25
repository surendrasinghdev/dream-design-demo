export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const img = (name: string) => `${base}/images/${name}.webp`;

export const site = {
  name: "Dream Design Tops and Customs LLC",
  phone: "865-243-0379",
  tel: "tel:+18652430379",
  email: "kyletag1@gmail.com",
  street: "3920 Martin Luther King Jr Ave",
  city: "Knoxville, TN 37914",
  facebook: "https://www.facebook.com/DreamDesignTopsandCustoms/",
  google: "https://www.google.com/maps/search/?api=1&query=Dream%20Design%20Tops%20and%20Customs%20LLC&query_place_id=ChIJ7w2YgewTXIgRFzf_Yz8RbRY",
};

export const nav = [["Services", "#services"], ["Our work", "#work"], ["How it works", "#process"], ["Reviews", "#reviews"], ["About", "#about"]];

export const jobTypes = ["Countertops", "Cabinets", "Bathroom", "Deck or addition", "Something else"];

export const services = [
  { photo: "countertops", title: "Countertops", text: "Granite, quartz and marble, cut and fitted to your kitchen or bath.", alt: "Speckled gray and white stone countertop with an undermount steel sink" },
  { photo: "cabinets", title: "Cabinets", text: "New custom cabinets, or new doors and finish on the ones you have.", alt: "White and gray shaker cabinets with a dark herringbone backsplash" },
  { photo: "bathrooms", title: "Bathrooms", text: "Showers, vanities, tile and tops.", alt: "Walk-in shower with marble-look tile and a hexagon tile floor" },
  { photo: "decks", title: "Decks and additions", text: "More room, inside or out.", alt: "Raised deck with white railings on a brick house" },
];

// Photos come from the business's own uploads to its Google listing.
export const work = [
  { photo: "work-island-kitchen", title: "White kitchen with a two-level island" },
  { photo: "work-white-black-tops", title: "White cabinets, black countertops" },
  { photo: "work-cabin-kitchen", title: "Cabin kitchen with a stone island" },
  { photo: "work-chevron-cabinets", title: "Chevron wood cabinet doors" },
  { photo: "work-blue-vanity", title: "Blue vanity with stone pulls" },
  { photo: "work-gray-cabinets", title: "Gray cabinets, speckled countertops" },
  { photo: "work-cabin-bath", title: "Double vanity and glass shower" },
  { photo: "work-wet-bar", title: "Wet bar with a stone top" },
  { photo: "work-gray-vanity", title: "Gray vanity with a veined top" },
];

// Exact excerpts from public reviews.
export const reviews = [
  { name: "Susan A Strulo", source: "Google", job: "", text: "Kyle was skilled, personal, and easy to work with. Even though I changed my mind several times he was very accommodating." },
  { name: "Rebecca Wooden", source: "Google", job: "Kitchen remodel", text: "My kitchen was old and outdated (think harvest gold stove) and now it is my favorite room in the whole house." },
  { name: "Janalee C.", source: "Thumbtack", job: "Bathrooms and cabinetry", text: "He does great work for a reasonable price. … We are very happy with all his work, but his cabinetry work is spectacular." },
  { name: "Steven B.", source: "HomeGuide", job: "Kitchen and bathroom", text: "Total cost for the kitchen upgrades with custom cabinets was much less than other custom cabinet suppliers, even for standard factory supplied cabinets." },
];
