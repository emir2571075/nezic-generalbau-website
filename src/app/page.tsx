import { Hero } from "@/components/sections/Hero";
import { Company } from "@/components/sections/Company";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Statement } from "@/components/sections/Statement";
import { Partner } from "@/components/sections/Partner";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Company />
      <Services />
      <Process />
      <Statement />
      <Partner />
      <Contact />
    </>
  );
}
