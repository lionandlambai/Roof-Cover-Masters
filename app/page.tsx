const wa = "https://wa.me/27614297741?text=Hi%20Roof%20Cover%20Masters%2C%20I%27d%20like%20a%20free%20quote.";

const services = [
  ["01", "All Types of Roofing", "New roofs, replacements and dependable repairs for tiled, metal and other roof systems."],
  ["02", "Waterproofing", "Roof and balcony waterproofing that helps keep your property dry and protected."],
  ["03", "Ceilings & Plastering", "Neat ceiling installation, chopping, replastering and smooth professional finishes."],
  ["04", "House Renovations", "Thoughtful upgrades and repairs that improve the look, feel and value of your home."],
  ["05", "Construction", "Reliable building work delivered with practical skill, care and attention to detail."],
  ["06", "Painting & Finishing", "Roof painting, building painting, overtile and barge board work for a lasting finish."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Roof Cover Masters home"><span className="brand-mark" aria-hidden="true"><i /><b>RCM</b></span><span><strong>Roof Cover</strong><small>Masters</small></span></a>
        <nav aria-label="Main navigation"><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <a className="header-cta" href={wa} target="_blank" rel="noreferrer">Get a free quote</a>
      </header>

      <section className="hero hero-banner" id="top">
        <img src="/roof-cover-masters-hero.png" alt="Roof Cover Masters — Built right. Covered for life. Roofing, renovations and construction." />
        <div className="hero-quote-bar">
          <div><small>Reliable property specialists</small><strong>Professional work. Free quotations.</strong></div>
          <div className="hero-actions"><a className="button primary" href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp <span>↗</span></a><a className="button secondary" href="tel:+27614297741">Call 061 429 7741</a></div>
          <div className="hero-proof"><span>✓ Quality workmanship</span><span>✓ Reliable service</span></div>
        </div>
      </section>

      <section className="intro"><p>One skilled team.</p><h2>Everything your property needs,<br />from the roof <em>down.</em></h2><a href="#services" aria-label="Explore our services">↓</a></section>

      <section className="services" id="services"><div className="section-head"><div><p className="eyebrow">What we do</p><h2>Complete property<br /><em>solutions.</em></h2></div><p>From urgent repairs to complete renovations, we bring dependable workmanship to every project—large or small.</p></div><div className="service-grid">{services.map(([n,title,desc])=><article key={n}><span>{n}</span><div className={`line-art art-${n}`} aria-hidden="true"><i /><i /><i /></div><h3>{title}</h3><p>{desc}</p><a href={wa} target="_blank" rel="noreferrer">Request a quote <b>↗</b></a></article>)}</div></section>

      <section className="about" id="about"><div className="about-art"><div className="blueprint"><i /><i /><i /><b>RCM</b></div><div className="experience"><strong>Built on</strong><span>skill & trust</span></div></div><div className="about-copy"><p className="eyebrow">Why Roof Cover Masters</p><h2>One call.<br /><em>Many solutions.</em></h2><p>Roof Cover Masters is your practical, reliable partner for roofing, construction, renovations and everyday property maintenance. We approach every job with the same goal: solid work, clear communication and a finish you can be proud of.</p><ul><li><b>Roof repairs & sagging repairs</b><span>Careful diagnosis and practical, lasting fixes.</span></li><li><b>Damp and waterproofing solutions</b><span>Protection for roofs, balconies and problem areas.</span></li><li><b>Skilled handyman services</b><span>The capable help you need for jobs around your property.</span></li></ul></div></section>

      <section className="contact" id="contact"><p className="eyebrow">Let’s get it sorted</p><h2>Need work done?<br /><em>Let’s talk.</em></h2><div className="service-area"><span aria-hidden="true">⌖</span><div><small>Service area</small><strong>Serving the whole of Johannesburg</strong></div></div><p>Tell us what you need and get a free, no-obligation quote.</p><div className="contact-actions"><a className="button light" href={wa} target="_blank" rel="noreferrer">WhatsApp us now <span>↗</span></a><a className="phone" href="tel:+27614297741"><small>Call us directly</small><strong>061 429 7741</strong></a></div></section>

      <footer><a className="brand brand-light" href="#top"><span className="brand-mark"><i /><b>RCM</b></span><span><strong>Roof Cover</strong><small>Masters</small></span></a><p>Roofing. Renovations. Construction. Handyman.</p><a className="back-to-top" href="#top">Back to top <span>↑</span></a></footer>
      <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Chat with Roof Cover Masters on WhatsApp">✆<span>WhatsApp</span></a>
    </main>
  );
}
