import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

export const metadata = {
  title: serviceSeo["car-transportation"].title,
  description: serviceSeo["car-transportation"].description,
};

export default function CarTransportationPage() {
  return (
    <ServiceOnPage
      service={serviceSeo["car-transportation"]}
      location="Medavakkam"
    />
  );
}