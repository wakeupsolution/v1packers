import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

export const metadata = {
  title: serviceSeo["domestic-moving"].title,
  description: serviceSeo["domestic-moving"].description,

};

export default function DomesticMovingPage() {
  return (
    <ServiceOnPage
      service={serviceSeo["domestic-moving"]}
      location="Medavakkam"
    />
  );
}