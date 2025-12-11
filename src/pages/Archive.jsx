function Archive() {
  const items = [
    { year: "2025", theme: "Threads of Change" },
    { year: "2024", theme: "Beyond Boundaries" },
    { year: "2023", theme: "Bold Beginnings" },
  ];
  return (
    <section className="page-section">
      <h2>Archive</h2>
      <p className="muted">Look back at previous editions and themes.</p>
      <ul className="archive-list">
        {items.map((item) => (
          <li key={item.year}>
            <strong>{item.year}</strong>
            <span>{item.theme}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Archive;

