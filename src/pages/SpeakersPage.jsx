import SpeakersCarousel from "../components/SpeakersCarousel.jsx";
import { speakers } from "../data/content.js";

function SpeakersPage() {
  return (
    <section className="page-section">
      <h2>Speakers</h2>
      <p className="muted">
        Meet the voices shaping this edition. Scroll through featured speakers
        below or stay tuned as we announce more.
      </p>
      <div className="speaker-grid">
        {speakers.map((s) => (
          <div className="speaker-card" key={s.name}>
            <img src={s.avatar} alt={s.name} />
            <div>
              <p className="eyebrow">{s.title}</p>
              <h4>{s.name}</h4>
              <p className="muted">{s.topic}</p>
            </div>
          </div>
        ))}
      </div>
      <SpeakersCarousel />
    </section>
  );
}

export default SpeakersPage;

