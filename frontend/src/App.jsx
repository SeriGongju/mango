import useSmoothScroll from "./hooks/useSmoothScroll";
import StorySection from "./components/StorySection";
import VideoSection from "./components/VideoSection.jsx";
import SellerServiceSection from "./components/SellerServiceSection.jsx";
import BuyerServiceSection from "./components/BuyerServiceSection.jsx";
import TotalCareSection from "./components/TotalCareSection.jsx";

export default function App() {
  useSmoothScroll();
  return (
    <main style={{ margin: "-8px" }}>
      <VideoSection
        src="/section-03.mp4"
        leftText="차량을 고르는 순간부터"
        rightText="세계로 향하는"
        endText="선적까지"
      />
      <StorySection />
      <SellerServiceSection />
      <BuyerServiceSection />
      <TotalCareSection />
    </main>
  );
}
