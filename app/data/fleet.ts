export type Vehicle = {
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  type: "SUV" | "Luxury" | "Sports";
  typeSlug: "suv" | "luxury" | "sports";
  year: number;
  price: number;
  image: string;
  engine: string;
  seats: number;
  doors: number;
  transmission: "Automatic";
  drive: string;
  color: string;
};

export const fleet: Vehicle[] = [
  {
    slug: "rox-01-2025",
    name: "ROX 01",
    brand: "ROX",
    brandSlug: "rox",
    type: "SUV",
    typeSlug: "suv",
    year: 2025,
    price: 700,
    image: "/cars/rox-01.webp",
    engine: "Hybrid",
    seats: 6,
    doors: 5,
    transmission: "Automatic",
    drive: "AWD",
    color: "White",
  },
  {
    slug: "range-rover-vogue-2025",
    name: "Range Rover Vogue",
    brand: "Land Rover",
    brandSlug: "land-rover",
    type: "Luxury",
    typeSlug: "luxury",
    year: 2025,
    price: 1400,
    image: "/cars/range-rover-vogue.webp",
    engine: "V8",
    seats: 5,
    doors: 5,
    transmission: "Automatic",
    drive: "AWD",
    color: "Black",
  },
  {
    slug: "range-rover-sport-2024",
    name: "Range Rover Sport",
    brand: "Land Rover",
    brandSlug: "land-rover",
    type: "SUV",
    typeSlug: "suv",
    year: 2024,
    price: 1000,
    image: "/cars/range-rover-sport.webp",
    engine: "V8",
    seats: 5,
    doors: 5,
    transmission: "Automatic",
    drive: "AWD",
    color: "Black",
  },
  {
    slug: "porsche-911-gt3-rs-2025",
    name: "Porsche 911 GT3 RS",
    brand: "Porsche",
    brandSlug: "porsche",
    type: "Sports",
    typeSlug: "sports",
    year: 2025,
    price: 4200,
    image: "/cars/porsche-911.webp",
    engine: "Flat-six",
    seats: 2,
    doors: 2,
    transmission: "Automatic",
    drive: "RWD",
    color: "Graphite",
  },
  {
    slug: "porsche-911-carrera-4-gts-2024",
    name: "Porsche 911 Carrera 4 GTS",
    brand: "Porsche",
    brandSlug: "porsche",
    type: "Sports",
    typeSlug: "sports",
    year: 2024,
    price: 1500,
    image: "/cars/porsche-911.webp",
    engine: "Flat-six",
    seats: 4,
    doors: 2,
    transmission: "Automatic",
    drive: "AWD",
    color: "Graphite",
  },
  {
    slug: "mercedes-amg-g63-2025",
    name: "Mercedes-AMG G63",
    brand: "Mercedes-Benz",
    brandSlug: "mercedes-benz",
    type: "Luxury",
    typeSlug: "luxury",
    year: 2025,
    price: 1600,
    image: "/cars/rovan-hero.webp",
    engine: "V8",
    seats: 5,
    doors: 5,
    transmission: "Automatic",
    drive: "AWD",
    color: "White",
  },
  {
    slug: "mercedes-amg-g63-white-2024",
    name: "Mercedes-AMG G63 White",
    brand: "Mercedes-Benz",
    brandSlug: "mercedes-benz",
    type: "SUV",
    typeSlug: "suv",
    year: 2024,
    price: 1400,
    image: "/cars/rolls-cullinan.webp",
    engine: "V8",
    seats: 5,
    doors: 5,
    transmission: "Automatic",
    drive: "AWD",
    color: "White",
  },
  {
    slug: "mercedes-amg-g63-green-2024",
    name: "Mercedes-AMG G63 Green",
    brand: "Mercedes-Benz",
    brandSlug: "mercedes-benz",
    type: "SUV",
    typeSlug: "suv",
    year: 2024,
    price: 1400,
    image: "/cars/rovan-hero.webp",
    engine: "V8",
    seats: 5,
    doors: 5,
    transmission: "Automatic",
    drive: "AWD",
    color: "Green",
  },
];

export const brands = Array.from(
  fleet.reduce((map, vehicle) => {
    const current = map.get(vehicle.brandSlug);
    map.set(vehicle.brandSlug, {
      name: vehicle.brand,
      slug: vehicle.brandSlug,
      count: (current?.count ?? 0) + 1,
      image: current?.image ?? vehicle.image,
    });
    return map;
  }, new Map<string, { name: string; slug: string; count: number; image: string }>()),
).map(([, brand]) => brand);

export const carTypes = [
  { name: "Luxury Cars", slug: "luxury", description: "Refined cabins and effortless presence for business, events and five-star arrivals.", image: "/cars/range-rover-vogue.webp" },
  { name: "SUV Cars", slug: "suv", description: "Commanding comfort, generous space and all-day capability across Dubai.", image: "/cars/rox-01.webp" },
  { name: "Sports Cars", slug: "sports", description: "Focused performance and iconic design for drives that deserve to be remembered.", image: "/cars/porsche-911.webp" },
];

export function getVehicle(slug: string) {
  return fleet.find((vehicle) => vehicle.slug === slug);
}

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}

export function getCarType(slug: string) {
  return carTypes.find((type) => type.slug === slug);
}
