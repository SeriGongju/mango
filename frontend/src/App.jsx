import { createGlobalStyle } from "styled-components";
import useSmoothScroll from "./hooks/useSmoothScroll";
import StorySection from "./components/StorySection.jsx";
import SellerServiceSection from "./components/SellerServiceSection.jsx";
import TotalCareSection from "./components/TotalCareSection.jsx";
import Header from "./components/Header.jsx";
import HeroSection from "./components/HeroSection.jsx";
import GlobalNetworkSection from "./components/GlobalNetworkSection.jsx";
import PartnersSection from "./components/PartnersSection.jsx";
import ClosingSection from "./components/ClosingSection.jsx";
import VehicleBrowseSection from "./components/VehicleBrowseSection";
import { ColorStyles } from "./components/ColorStyles.js";
import { scrollbarStyles } from "./components/ScrollArea";

const PageScrollbar = createGlobalStyle`
  html {
    ${scrollbarStyles("medium")}
  }
`;

export default function App() {
  const scrollControl = useSmoothScroll();

  return (
    <>
      <ColorStyles />
      <PageScrollbar />
      <Header />

      <main>
        <HeroSection scrollControl={scrollControl} />
        <SellerServiceSection scrollControl={scrollControl} />
        <StorySection />
        <TotalCareSection />
        <GlobalNetworkSection />
        <PartnersSection />
        <ClosingSection
          videoSrc="https://media.githubusercontent.com/media/SeriGongju/mango/main/frontend/public/videos/mangocar-intro.mp4"
          posterSrc={`${import.meta.env.BASE_URL}videos/mangocar-intro.png`}
          vehiclesHref="/vehicles"
        />
        <VehicleBrowseSection vehiclesHref="https://stage.mangoworldcar.com/ko/car-normal-search-list" />
      </main>
    </>
  );
}
