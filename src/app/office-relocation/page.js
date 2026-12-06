import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

export const metadata = {
  title: serviceSeo["office-relocation"].title,
  description: serviceSeo["office-relocation"].description,
};

export default function OfficeRelocationPage() {
  return (
    <ServiceOnPage
      service={serviceSeo["office-relocation"]}
      location="Medavakkam"
    />
  );
}