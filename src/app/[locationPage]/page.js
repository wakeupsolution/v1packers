
import { notFound } from "next/navigation";
import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

// All 30 service locations
const areas = [
  "Medavakkam",
  "Sholinganallur",
  "Mambakkam",
  "Madipakkam",
  "Pallikaranai",
  "Navalur",
  "Perumbakkam",
  "Sithalapakkam",
  "Vengaivasal",
  "Sembakkam",
  "Rajakilpakkam",
  "Selaiyur",
  "Tambaram",
  "Chitlapakkam",
  "Kovilambakkam",
  "Keelkattalai",
  "Nanmangalam",
  "Nanganallur",
  "Velachery",
  "Thoraipakkam",
  "Karapakkam",
  "Perungudi",
  "Chromepet",
  "Pallavaram",
  "East Tambaram",
  "Puzhuthivakkam",
  "Ullagaram",
  "Thiruvallur",
  "Pondicherry",
  "Coimbatore",
];

// Six services and their URL slugs
const serviceRoutes = [
  {
    key: "house-shifting",
    slug: "packers-and-movers",
  },
  {
    key: "office-relocation",
    slug: "office-relocation",
  },
  {
    key: "packing-services",
    slug: "packing-services",
  },
  {
    key: "domestic-moving",
    slug: "domestic-packers-and-movers",
  },
  {
    key: "bike-transportation",
    slug: "bike-transport",
  },
  {
    key: "car-transportation",
    slug: "car-transport",
  },
];

// Convert location names into URL-friendly slugs
function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
}

// Generate all 180 location URLs
export async function generateStaticParams() {
  const params = [];

  for (const service of serviceRoutes) {
    for (const area of areas) {
      params.push({
        locationPage: `${service.slug}-in-${slugify(area)}`,
      });
    }
  }

  return params;
}

// Find matching service and location from URL
function getDetails(urlSlug) {
  if (!urlSlug || typeof urlSlug !== "string") {
    return null;
  }

  const separatorIndex = urlSlug.lastIndexOf("-in-");

  if (separatorIndex === -1) {
    return null;
  }

  const serviceSlug = urlSlug.substring(0, separatorIndex);
  const areaSlug = urlSlug.substring(separatorIndex + 4);

  const matchedService = serviceRoutes.find(
    (item) => item.slug === serviceSlug
  );

  const matchedArea = areas.find(
    (area) => slugify(area) === areaSlug
  );

  if (!matchedService || !matchedArea) {
    return null;
  }

  const service = serviceSeo[matchedService.key];

  if (!service) {
    return null;
  }

  return {
    service,
    area: matchedArea,
  };
}

// Dynamic SEO metadata for every service-area page
export async function generateMetadata({ params }) {
  const { locationPage } = await params;

  const details = getDetails(locationPage);

  if (!details) {
    return {
      title: "Page Not Found | V1 Packers and Movers",
      description: "The requested service page could not be found.",
    };
  }

  const { service, area } = details;

  const title = service.title
    ? service.title.replace(/Medavakkam/gi, area)
    : `${service.name} in ${area} | V1 Packers and Movers`;

  const description = service.description
    ? service.description.replace(/Medavakkam/gi, area)
    : `Looking for ${service.name} in ${area}? Contact V1 Packers and Movers Chennai for reliable and affordable moving services.`;

  return {
    title,
    description,

    keywords: [
      ...(Array.isArray(service.keywords)
        ? service.keywords
        : []),
      `${service.name} in ${area}`,
      `Packers and Movers in ${area}`,
    ],

    alternates: {
      canonical: `https://v1packersandmoverschennai.com/${locationPage}`,
    },

    openGraph: {
      title,
      description,
      url: `https://v1packersandmoverschennai.com/${locationPage}`,
      siteName: "V1 Packers and Movers Chennai",
      type: "website",
    },
  };
}

// Location service page
export default async function LocationPage({ params }) {
  const { locationPage } = await params;

  const details = getDetails(locationPage);

  if (!details) {
    notFound();
  }

  return (
    <ServiceOnPage
      service={details.service}
      location={details.area}
    />
  );
}
