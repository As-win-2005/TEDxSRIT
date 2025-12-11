function Tickets() {
  return (
    <section className="page-section">
      <h2>Tickets</h2>
      <p className="muted">
        Limited seats available. Please fill out the short form and we will
        share payment details with you.
      </p>
      <form className="ticket-form">
        <label>
          Full name
          <input type="text" placeholder="Your name" required />
        </label>
        <label>
          Email
          <input type="email" placeholder="you@example.com" required />
        </label>
        <label>
          Motivation
          <textarea placeholder="Why do you want to attend?" rows="3" />
        </label>
        <button type="submit" className="button solid">
          Submit Request
        </button>
      </form>
    </section>
  );
}

export default Tickets;

