import HomeSlider from "../Components/HomeSlider";
import MarqueeBar from "../Components/MarqueeBar";

export default function Home() {
  return (
    <div style={{ direction: "rtl" }}>
      <HomeSlider />
      <MarqueeBar />
    </div>
  );
}
