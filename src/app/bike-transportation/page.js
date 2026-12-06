import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

export const metadata = {
  title: serviceSeo["bike-transportation"].title,
  description: serviceSeo["bike-transportation"].description,

};

export default function BikeTransportationPage() {
  return (
    <ServiceOnPage
      service={serviceSeo["bike-transportation"]}
      location="Medavakkam"
    />
  );
}