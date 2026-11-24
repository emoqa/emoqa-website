import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import ProjectsCarousel from "@/components/sections/ProjectsCarousel";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Industries from "@/components/sections/Industries";
import Process from "@/components/sections/Process";
import CTA from "@/components/sections/CTA";
import BlogsCarousel from "@/components/sections/BlogsCarousel";
import { listPublished } from "@/lib/server/posts";

// Blog posts come from the database, so scheduled ones appear on time.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ProjectsCarousel />
      <Services />
      <Testimonials />
      <Industries />
      <Process />
      <CTA />
      <BlogsCarousel blogs={listPublished().slice(0, 9)} />
    </>
  );
}
