function Partners() {
  const partners = ["Synapse", "Community Lab", "Local Innovators", "Design Guild"];
  return (
    <section className="page-section">
      <h2>Partners</h2>
      <p className="muted">
        We collaborate with organizations that champion curiosity, courage, and
        community. Interested in partnering? Reach out via the contact page.
      </p>
      <div className="pill-row">
        {partners.map((p) => (
          <span className="pill" key={p}>
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Partners;

