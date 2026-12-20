import Image from "next/image";
import Link from "next/link";
import CallbackForm from "./callback-form";

const services = [
  ["House help", "Everyday household assistance"],
  ["Plumbing", "Leaks, fittings and common repairs"],
  ["Electrical", "Household repairs and installation"],
  ["Drivers", "Local travel and family requirements"],
  ["Babysitting", "At-home support for children"],
  ["Elderly care", "Practical help and companionship"],
  ["Maternity care", "Postnatal assistance at home"],
  ["Home nursing", "Recovery and ongoing care support"],
];

const plannedSteps = [
  ["01", "Tell us what you need", "Share the service, area and a convenient time for us to call."],
  ["02", "We check locally", "Our Kozhikode team reviews the request and confirms what is available."],
  ["03", "You receive the details", "Before a visit, we share the professional and service information with you."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link href="#top" aria-label="Homigate home">
          <Image src="/homigate-logo.png" alt="Homigate" width={3586} height={733} priority />
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="#services">Services</Link>
          <Link href="#process">How it works</Link>
          <Link href="#contact">Contact</Link>
        </nav>
        <a className="header-contact" href="#waitlist">Request a callback</a>
      </header>

      <div className="launch-strip">Kozhikode · Preparing for launch in December 2026</div>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Help at home, coordinated locally</p>
          <h1>A simpler way to arrange everyday help at home.</h1>
          <p className="intro">Homigate is building a local network for household and care services in Kozhikode. Tell us what you need; our team will speak with you directly.</p>
          <div className="hero-actions">
            <a className="primary-action" href="#waitlist">Request a callback</a>
            <a className="text-link" href="#services">View planned services</a>
          </div>
        </div>
        <aside className="hero-note" aria-label="Current launch status">
          <p className="note-label">A clear note before you enquire</p>
          <h2>We are not taking bookings yet.</h2>
          <p>This is a pre-launch website. A callback helps us understand local demand; it does not create or confirm a booking.</p>
          <dl>
            <div><dt>Launch area</dt><dd>Kozhikode</dd></div>
            <div><dt>Planned categories</dt><dd>8 services</dd></div>
            <div><dt>Enquiries</dt><dd>Phone or WhatsApp</dd></div>
          </dl>
        </aside>
      </section>

      <section className="services-section" id="services">
        <div className="section-intro">
          <p className="eyebrow">Planned services</p>
          <h2>Practical support for the people and places you care for.</h2>
          <p>Final availability will depend on your location and the professionals in our network when bookings open.</p>
        </div>
        <div className="service-list">
          {services.map(([title, description], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-intro inverse">
          <p className="eyebrow">The planned process</p>
          <h2>One request. A real conversation. Clear next steps.</h2>
          <p>We are designing the service around direct communication rather than leaving you to figure everything out alone.</p>
        </div>
        <div className="process-list">
          {plannedSteps.map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="verification-note"><strong>Professional checks are still being finalised.</strong> We will publish the complete onboarding and verification policy before bookings open.</p>
      </section>

      <section className="waitlist-section" id="waitlist">
        <div className="section-intro">
          <p className="eyebrow">Pre-launch enquiries</p>
          <h2>What kind of help are you looking for?</h2>
          <p>Leave the basics and continue in WhatsApp. A Homigate team member can call to understand your requirement and area.</p>
          <p className="direct-contact">Prefer to speak directly?<br /><a href="tel:+919567304092">+91 95673 04092</a></p>
        </div>
        <CallbackForm services={services.map(([title]) => title)} />
      </section>

      <section className="founder-note">
        <p className="eyebrow">Why we are building Homigate</p>
        <blockquote>“Finding dependable everyday help should feel straightforward, local and human.”</blockquote>
        <p className="founder-copy">We are starting in Kozhikode, listening to families and building the service carefully before accepting bookings.</p>
        <div className="signatures">
          <p><strong>Dr. Rafnas Kuruniyan</strong><span>Co-founder · Paediatrician</span></p>
          <p><strong>Dr. Aneesh M. Koya</strong><span>Co-founder · Research Scientist, AI/ML</span></p>
        </div>
        <p className="technical-partner">Technical partner: <strong>Askhalan</strong>, Full Stack Developer</p>
      </section>

      <footer id="contact">
        <div className="footer-main">
          <Image src="/homigate-logo.png" alt="Homigate" width={3586} height={733} />
          <p>Pre-launch home-services platform<br />Kozhikode, Kerala</p>
        </div>
        <div><h3>Contact</h3><a href="tel:+919567304092">+91 95673 04092</a><a href="https://wa.me/919567304092" target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:homigate.connect@gmail.com">homigate.connect@gmail.com</a></div>
        <div><h3>Information</h3><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link><span>Launch planned: December 2026</span></div>
        <small>© 2026 Homigate. Preliminary website information; details may change before launch.</small>
      </footer>
    </main>
  );
}
