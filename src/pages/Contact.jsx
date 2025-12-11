function Contact() {
  return (
    <section className="page-section">
      <h2>Contact</h2>
      <p className="muted">
        Questions about the event, tickets, or partnerships? Drop us a message.
      </p>
      <form className="ticket-form">
        <label>
          Name
          <input type="text" placeholder="Your name" required />
        </label>
        <label>
          Email
          <input type="email" placeholder="you@example.com" required />
        </label>
        <label>
          Message
          <textarea placeholder="How can we help?" rows="4" required />
        </label>
        <button type="submit" className="button solid">
          Send Message
        </button>
      </form>
      <div className="muted">
        <p>Venue: FLAME University, Pune</p>
        <p>Email: hello@tedxflame.edu</p>
      </div>
    </section>
  );
}

export default Contact;

