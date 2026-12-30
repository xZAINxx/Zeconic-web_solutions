import { services } from "@/lib/services";
import ServiceBlock from "./ServiceBlock";

export default function ServicesPage() {
  return (
    <>
      {services.map((service) => (
        <ServiceBlock key={service.id} service={service} />
      ))}
    </>
  );
}
