import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

export const metadata = {
  title: serviceSeo["packing-services"].title,
  description: serviceSeo["packing-services"].description,

};

export default function PackingServicesPage() {
  return (
    <ServiceOnPage
      service={serviceSeo["packing-services"]}
      location="Medavakkam"
    />
  );
}