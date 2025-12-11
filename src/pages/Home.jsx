import Hero from "../components/Hero.jsx";
import ThemeSection from "../components/ThemeSection.jsx";
import SpeakersCarousel from "../components/SpeakersCarousel.jsx";
import TicketBanner from "../components/TicketBanner.jsx";
import InfoBlocks from "../components/InfoBlocks.jsx";
import { eventDate } from "../data/content.js";

function Home() {
  return (
    <>
      <Hero eventDate={eventDate} />
      <ThemeSection />
      <SpeakersCarousel />
      <TicketBanner />
      <InfoBlocks />
    </>
  );
}

export default Home;

