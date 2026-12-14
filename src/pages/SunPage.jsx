import PageLayout from "../components/layout/PageLayout.jsx";
import SunHero from "../components/sun/SunHero.jsx";
import SunMetrics from "../components/sun/SunMetrics.jsx";
import {
  FusionChapter,
  LayersChapter,
  LifeChapter,
  SpaceWeatherChapter,
  SunCta,
} from "../components/sun/SunChapters.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function SunPage() {
  useDocumentTitle("الشمس | أسترا");

  return (
    <PageLayout theme="sun" footer="full">
      <SunHero />
      <SunMetrics />
      <FusionChapter />
      <LayersChapter />
      <SpaceWeatherChapter />
      <LifeChapter />
      <SunCta />
      <div className="h-[80px] xl:h-[170px]" />
    </PageLayout>
  );
}
