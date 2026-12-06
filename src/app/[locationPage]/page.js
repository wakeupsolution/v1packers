import { notFound } from "next/navigation";
import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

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

// Convert area name into URL slug
const slugify = (value) =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

// Find service and location from URL
function getDetails(urlSlug) {
  const separatorIndex = urlSlug.lastIndexOf("-in-");

  if (separatorIndex === -1) {
    return null;
  }

  const serviceSlug = urlSlug.substring(0, separatorIndex);
  const areaSlug = urlSlug.substring(separatorIndex + 4);

  // Find matching service
  const service = Object.values(serviceSeo).find(
    (item) => item.slug === serviceSlug
  );

  if (!service) {
    return null;
  }

  // Find matching location
  const area = areas.find(
    (item) => slugify(item) === areaSlug
  );

  if (!area) {
    return null;
  }

  return {
    service,
    area,
  };
}

// Dynamic SEO metadata
export async function generateMetadata({ params }) {
  const { locationPage } = await params;

  const details = getDetails(locationPage);

  if (!details) {
    return {
      title: "Page Not Found | V1 Packers & Movers",
    };
  }

  const { service, area } = details;

  return {
    title: `${service.name} in ${area} | V1 Packers & Movers Chennai`,

    description: `${service.name} in ${area}. Contact V1 Packers & Movers Chennai for reliable packing, moving and relocation services.`,

    keywords: [
      `${service.name} in ${area}`,
      `${service.name} services in ${area}`,
      `Packers and Movers ${area}`,
    ],

    alternates: {
      canonical: `/${service.slug}-in-${slugify(area)}`,
    },
  };
}

// Dynamic location page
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