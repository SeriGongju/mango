import useSmoothScroll from "./hooks/useSmoothScroll";
import StorySection from "./components/StorySection.jsx";
import VideoSection from "./components/VideoSection.jsx";
import SellerServiceSection from "./components/SellerServiceSection.jsx";
import BuyerServiceSection from "./components/BuyerServiceSection.jsx";
import TotalCareSection from "./components/TotalCareSection.jsx";
import Header from "./components/Header.jsx";
import HeroSection from "./components/HeroSection.jsx";
import GlobalNetworkSection from "./components/GlobalNetworkSection.jsx";
import PartnersSection from "./components/PartnersSection.jsx";
import ClosingSection from "./components/ClosingSection";

export default function App() {
  const scrollControl = useSmoothScroll();

  return (
    <>
      <Header />

      <main>
         <HeroSection scrollControl={scrollControl} />
        <SellerServiceSection scrollControl={scrollControl} />
       
         <StorySection />
       
        {/* <BuyerServiceSection /> */}
        <TotalCareSection />
         <GlobalNetworkSection />
         <PartnersSection />
           {/* <VideoSection
          src="/videos/hero.mp4"
          leftText="한국 중고차 수출의"
          rightText="새로운 기준,"
          endText="망고카"
        />  */}
        <ClosingSection
  videoSrc="https://media.githubusercontent.com/media/SeriGongju/mango/main/frontend/public/videos/mangocar-intro.mp4"
  posterSrc={`${import.meta.env.BASE_URL}videos/mangocar-intro.png`}
  vehiclesHref="/vehicles"
/>
      </main>
    </>
  );
}
