import { HeroSection } from "../components/HeroSection";
import { MarqueeBanner } from "../components/MarqueeBanner";
import { FeaturedLand } from "../components/FeaturedLand";
import { FeaturedHomes } from "../components/FeaturedHomes";
import { JustAdded } from "../components/JustAdded";
import { WhyHive } from "../components/WhyHive";
import { FAQSection } from "../components/FAQSection";
import { Seo } from "../seo/Seo";
import { PAGE_SEO } from "../seo/pages";
import { organization, website } from "../seo/schema";

export function HomePage() {
  return (
    <>
      <Seo {...PAGE_SEO.home} jsonLd={[organization(), website()]} />
      <HeroSection />
      <main className="bg-white">
        <MarqueeBanner />
        <FeaturedLand />
        <FeaturedHomes />
        <JustAdded />
        <WhyHive />
        <FAQSection />
      </main>
    </>
  );
}
