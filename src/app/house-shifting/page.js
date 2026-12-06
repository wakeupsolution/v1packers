import ServiceOnPage from "@/components/ServiceOnPage";
import { serviceSeo } from "@/data/serviceSeo";

export const metadata = {
  title: serviceSeo["house-shifting"].title,
  description: serviceSeo["house-shifting"].description,
};

export default function HouseShiftingPage() {
  return (
    <ServiceOnPage
      service={serviceSeo["house-shifting"]}
      location="Medavakkam"
    />
  );
}