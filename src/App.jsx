const supportTiles = [
  {
    title: "Trips",
    body: "Review upcoming flights, delay details, and rebooking options.",
    action: "Manage trip"
  },
  {
    title: "Bags",
    body: "Track checked baggage and see the latest scan location.",
    action: "Track bags"
  },
  {
    title: "Seats",
    body: "Check assigned seats or look for available alternatives.",
    action: "View seats"
  },
  {
    title: "Premier support",
    body: "Get help from a United representative during disruptions.",
    action: "Start chat"
  }
];

const quickLinks = [
  "Flight status",
  "Check in",
  "MileagePlus",
  "Receipts",
  "Refunds",
  "Accessibility"
];

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="United home">
          <span className="brand-mark" aria-hidden="true">
            UNITED
          </span>
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#travel-help">Travel help</a>
          <a href="#trips">My trips</a>
          <a href="#bags">Bags</a>
          <a href="#support">Support</a>
        </nav>
        <div className="header-actions">
          <button type="button" className="link-button">
            Search
          </button>
          <button type="button" className="sign-in-button">
            Sign in
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">United customer support</p>
            <h1 id="hero-title">How can we help today?</h1>
            <p className="hero-copy">
              Get help with rebooking, baggage, seat assignments, and trip
              disruptions. The Traveler Assistant can connect you with Premier
              Support when you need a live agent.
            </p>
            <div className="search-panel" role="search">
              <label htmlFor="support-search">Search support topics</label>
              <div className="search-row">
                <input
                  id="support-search"
                  type="search"
                  placeholder="Try “track my bag” or “rebook my flight”"
                />
                <button type="button">Search</button>
              </div>
            </div>
          </div>
        </section>

        <section className="quick-links" aria-label="Quick links">
          {quickLinks.map((link) => (
            <a href="#support" key={link}>
              {link}
            </a>
          ))}
        </section>

        <section className="support-grid" id="travel-help" aria-labelledby="support-title">
          <div className="section-heading">
            <p className="eyebrow">Self-service</p>
            <h2 id="support-title">Popular support options</h2>
          </div>
          <div className="tile-grid">
            {supportTiles.map((tile) => (
              <article className="support-tile" key={tile.title}>
                <h3>{tile.title}</h3>
                <p>{tile.body}</p>
                <button type="button">{tile.action}</button>
              </article>
            ))}
          </div>
        </section>

        <section className="trip-status" id="trips" aria-labelledby="status-title">
          <div>
            <p className="eyebrow">Disruption assistance</p>
            <h2 id="status-title">Traveler Assistant live demo</h2>
            <p>
              Open the chat widget and try a MileagePlus number such as
              <strong> MP123456</strong>. Ask about rebooking, baggage, seats,
              or request an agent.
            </p>
          </div>
          <div className="status-board" aria-label="Example flight disruption">
            <div>
              <span>Flight</span>
              <strong>UA102</strong>
            </div>
            <div>
              <span>Route</span>
              <strong>ORD to EWR</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>Delayed weather</strong>
            </div>
            <div>
              <span>Rebook</span>
              <strong>UA220 at 13:10</strong>
            </div>
          </div>
        </section>

        <section className="chat-setup" id="support" aria-labelledby="chat-title">
          <div>
            <p className="eyebrow">Amazon Connect</p>
            <h2 id="chat-title">Chat with United Support</h2>
            <p>
              The hosted Amazon Connect communications widget is loaded from
              your Connect instance and appears in the lower-right corner.
            </p>
          </div>
          <div className="widget-card">
            <h3>Chat widget coming next</h3>
            <p>
              Deploy this page first, then use its GitHub Pages domain in the
              Amazon Connect communications widget allowlist.
            </p>
            <code>https://mrinal-yadav.github.io/united/</code>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>United Support</strong>
          <p>Demo website for Amazon Connect chat integration.</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#travel-help">Help center</a>
          <a href="#bags">Baggage</a>
          <a href="#support">Contact us</a>
        </nav>
      </footer>
    </div>
  );
}

export default App;
