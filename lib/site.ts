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

export const nav = [
  ["Our work", "/our-work/"],
  ["How it works", "/how-it-works/"],
  ["About", "/about/"],
  ["Reviews", "/#reviews"],
  ["Contact", "/contact/"],
];

// Exact excerpts from public reviews.
export const reviews = [
  { name: "Susan A Strulo", source: "Google", job: "", text: "Kyle was skilled, personal, and easy to work with. Even though I changed my mind several times he was very accommodating." },
  { name: "Rebecca Wooden", source: "Google", job: "Kitchen remodel", text: "My kitchen was old and outdated (think harvest gold stove) and now it is my favorite room in the whole house." },
  { name: "Janalee C.", source: "Thumbtack", job: "Bathrooms and cabinetry", text: "He does great work for a reasonable price. … We are very happy with all his work, but his cabinetry work is spectacular." },
  { name: "Steven B.", source: "HomeGuide", job: "Kitchen and bathroom", text: "Total cost for the kitchen upgrades with custom cabinets was much less than other custom cabinet suppliers, even for standard factory supplied cabinets." },
];
