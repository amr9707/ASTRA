import PageLayout from "../components/layout/PageLayout.jsx";
import MilkyWayHero from "../components/milky-way/MilkyWayHero.jsx";
import GalaxyMap from "../components/milky-way/GalaxyMap.jsx";
import BlackHole from "../components/milky-way/BlackHole.jsx";
import Gallery from "../components/milky-way/Gallery.jsx";
import { Collision, MilkyWayCta } from "../components/milky-way/Collision.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function MilkyWayPage() {
  useDocumentTitle("مجرة درب التبانة | أسترا");

  return (
    <PageLayout theme="milky" footer="full">
      <MilkyWayHero />
      <GalaxyMap />
      <BlackHole />
      <Gallery />
      <Collision />
      <MilkyWayCta />
      <div className="h-[80px] xl:h-[120px]" />
    </PageLayout>
  );
}
