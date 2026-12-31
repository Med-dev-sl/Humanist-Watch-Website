import Hero from "@/app/components/home/hero";
import Stats from "@/app/components/home/stats";
import WhoWeAre from "@/app/components/home/who-we-are";
import Programs from "@/app/components/home/programs";
import Stories from "@/app/components/home/stories";
import Newsroom from "@/app/components/home/newsroom";
import Team from "@/app/components/home/team";
import Partners from "@/app/components/home/partners";
import GallerySection from "@/app/components/home/gallery";
import Volunteer from "@/app/components/home/volunteer";
import ContactSection from "@/app/components/home/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <WhoWeAre />
      <Programs />
      <Stories />
      <Newsroom />
      <Team />
      <Partners />
      <GallerySection />
      <Volunteer />
      <ContactSection />
    </>
  );
}
