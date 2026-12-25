export const site = {
  name: "Dream Design Tops and Customs",
  phone: "865-243-0379",
  tel: "tel:+18652430379",
};

export const jobTypes = ["Countertops", "Cabinets", "Bathroom", "Deck or addition", "Something else"];

export type PhotoData = { src: string; width: number; height: number; alt: string };

/** Real job photos from the Google listing. A missing key renders a labeled box instead. */
export const photos: Partial<Record<"logo" | "hero" | "countertops" | "cabinets" | "bathrooms" | "decks", PhotoData>> = {
  logo: { src: "logo.webp", width: 192, height: 167, alt: "" },
  hero: { src: "hero-white-kitchen-island.webp", width: 1100, height: 1179, alt: "White kitchen with a speckled gray and white stone island and matching backsplash" },
  countertops: { src: "countertop-gray-sink.webp", width: 900, height: 942, alt: "Gray veined countertop with an undermount steel sink over natural wood cabinets" },
  cabinets: { src: "cabinets-reclaimed-chevron.webp", width: 840, height: 753, alt: "Kitchen cabinets with wood doors laid in a chevron pattern and a farmhouse sink" },
  bathrooms: { src: "bathroom-tiled-shower.webp", width: 900, height: 1102, alt: "Walk-in shower with marble-look wall tile, a mosaic band and a hexagon tile floor" },
  decks: { src: "deck-covered-porch.webp", width: 900, height: 545, alt: "Raised deck with white railings, stairs and a roof on the back of a brick house" },
};
