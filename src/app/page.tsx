import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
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
      <Marquee />
      <Company />
      <Services />
      <Process />
      <Statement />
      <Partner />
      <Contact />
    </>
  );
}
