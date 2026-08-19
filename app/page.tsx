const features = [
  ["One-click capture", "Save the current page with its title and source URL."],
  ["Precise selection", "Capture only the text or media link that matters."],
  ["Local destination", "Deliver organized notes to your active Obsidian Vault."],
] as const;

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="BrainPost.me Capture home">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>BrainPost.me <em>Capture</em></span>
        </a>
        <div className="nav-links">
          <a href="/privacy">Privacy</a>
          <a href="https://github.com/zhouchangui/brainpost-chrome-pages/issues">Support</a>
          <a className="nav-cta" href="https://brainpost.me/">Official website</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Chrome extension · Public information</p>
          <h1>From the web<br />to your <span>Obsidian Vault.</span></h1>
          <p className="lede">
            Capture web pages, selected text, and media links without breaking
            your reading flow. BrainPost keeps the source traceable and routes
            every capture to your active local Vault.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="https://brainpost.me/">Get started on BrainPost.me</a>
            <a className="button secondary" href="/privacy">Read the privacy policy</a>
          </div>
          <p className="clarifier">This is the public information site for BrainPost.me Capture. The main BrainPost service remains at brainpost.me.</p>
        </div>

        <div className="capture-card" aria-label="Example capture flow">
          <div className="card-top"><span>Capture ready</span><span className="status">Vault connected</span></div>
          <div className="source-line"><span className="source-icon">W</span><div><strong>Research article</strong><small>example.com/article</small></div></div>
          <div className="selection">
            <small>SELECTED CONTENT</small>
            <p>“The useful idea, preserved with its source and context.”</p>
          </div>
          <div className="route"><span>Destination</span><strong>Obsidian / Inbox</strong></div>
          <div className="capture-button">Save to Vault <span>→</span></div>
        </div>
      </section>

      <section className="feature-strip" aria-label="Key features">
        {features.map(([title, copy], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </section>

      <section className="trust">
        <div>
          <p className="eyebrow">Private by design</p>
          <h2>Your capture starts only when you ask.</h2>
        </div>
        <p>
          The extension does not scan pages in the background. Your Identity
          Token stays in extension-local storage and is used only to authenticate
          requests to BrainPost.
        </p>
      </section>

      <footer>
        <span>BrainPost.me Capture</span>
        <div><a href="/privacy">Privacy</a><a href="https://github.com/zhouchangui/brainpost-chrome-pages/issues">Support</a><a href="https://brainpost.me/">Main website</a></div>
      </footer>
    </main>
  );
}
