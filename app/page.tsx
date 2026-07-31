import type { Metadata } from "next";
import Link from "next/link";
import { Experience } from "./components/Experience";
import { Footer, Navigation, WhatsAppFloat } from "./components/SiteChrome";

export const metadata: Metadata = {
  title: "Luxury Car Rental Dubai | Rovan Car Rental",
  description:
    "Discover Rovan's curated luxury and performance car collection in Dubai. Private delivery, transparent terms, and a 24/7 concierge.",
};

const vehicles = [
  {
    name: "Range Rover Vogue 2025",
    type: "Luxury SUV",
    price: "1,400",
    image: "/cars/rovan-hero.webp",
    href: "/fleet/range-rover-autobiography",
    specs: ["5 seats", "Automatic", "AWD"],
  },
  {
    name: "Porsche 911 GT3 RS 2025",
    type: "Performance",
    price: "4,200",
    image: "/cars/porsche-911.webp",
    href: "#booking",
    specs: ["4 seats", "Automatic", "RWD"],
  },
  {
    name: "Rolls-Royce Cullinan",
    type: "Signature",
    price: "On request",
    image: "/cars/rolls-cullinan.webp",
    href: "#booking",
    specs: ["5 seats", "Automatic", "AWD"],
  },
];

const faqs = [
  [
    "What do I need to rent a luxury car in Dubai?",
    "UAE residents need a valid UAE driving licence and Emirates ID. Visitors need a passport, visit visa, home-country licence and, where required, an international driving permit.",
  ],
  [
    "Can Rovan deliver the car to my hotel or airport?",
    "Yes. We arrange discreet delivery and collection across Dubai, including hotels, private residences, offices and airport terminals, subject to confirmation.",
  ],
  [
    "Is insurance included?",
    "Basic insurance is included with every rental. Additional protection options can be arranged by your concierge before handover.",
  ],
  [
    "Can I reserve for a week or a month?",
    "Absolutely. Daily, weekly and monthly arrangements are available, with preferred rates for longer stays.",
  ],
  [
    "How quickly can I receive a vehicle?",
    "Many vehicles can be delivered the same day. Your concierge will confirm availability, documentation and the earliest handover time.",
  ],
];

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: "Rovan Car Rental",
    description: "Luxury and performance car rental in Dubai.",
    areaServed: "Dubai, United Arab Emirates",
    image: "/og.png",
    priceRange: "AED",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <Experience />
      <div className="page-loader" aria-hidden="true">
        <img src="/brand/rovan-mark.png" alt="" />
        <span />
      </div>
      <Navigation />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-media" aria-hidden="true">
            <img
              src="/cars/rovan-hero.webp"
              alt=""
              width="2400"
              height="959"
              fetchPriority="high"
            />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content shell">
            <p className="eyebrow reveal">Private mobility, Dubai</p>
            <h1 id="hero-title" className="display reveal">
              The art<br />
              <span>of arrival.</span>
            </h1>
            <p className="hero-copy reveal">
              A considered collection of exceptional cars, delivered wherever
              your Dubai story begins.
            </p>
            <div className="hero-actions reveal">
              <Link className="button button-primary ripple" href="#fleet">
                Explore the collection <span>↗</span>
              </Link>
              <Link className="text-link" href="#booking">
                Speak to a concierge <span>→</span>
              </Link>
            </div>
          </div>
          <div className="hero-rail shell reveal" aria-label="Service highlights">
            <span>24/7 private concierge</span>
            <span>Delivery across Dubai</span>
            <span>Daily · weekly · monthly</span>
          </div>
          <a className="scroll-cue" href="#fleet" aria-label="Scroll to the collection">
            <i />
          </a>
        </section>

        <section className="numbers-bar" aria-label="Rovan at a glance">
          <div className="shell numbers-grid">
            <div><strong data-count="30">0</strong><span>curated vehicles</span></div>
            <div><strong data-count="16">0</strong><span>luxury marques</span></div>
            <div><strong>24/7</strong><span>private concierge</span></div>
            <div><strong>30<span>min</span></strong><span>average response</span></div>
          </div>
        </section>

        <section className="section shell" id="fleet">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">The Rovan collection</p>
              <h2>Machines with presence.</h2>
            </div>
            <div className="section-heading-side">
              <p>
                From commanding SUVs to focused performance cars, every model
                is selected for the way it makes a journey feel.
              </p>
              <Link className="text-link" href="#brands">View every vehicle <span>→</span></Link>
            </div>
          </div>
          <div className="vehicle-grid">
            {vehicles.map((vehicle, index) => (
              <article className="vehicle-card reveal" key={vehicle.name}>
                <Link href={vehicle.href} aria-label={`View ${vehicle.name}`}>
                  <div className="vehicle-image">
                    <img
                      src={vehicle.image}
                      alt={`${vehicle.name} available from Rovan Car Rental`}
                      width="1600"
                      height="1067"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                    <span className="card-index">0{index + 1}</span>
                    <span className="card-arrow">↗</span>
                  </div>
                  <div className="vehicle-body">
                    <p>{vehicle.type}</p>
                    <h3>{vehicle.name}</h3>
                    <ul>
                      {vehicle.specs.map((spec) => <li key={spec}>{spec}</li>)}
                    </ul>
                    <div className="price-row">
                      <span>From</span>
                      <strong>{vehicle.price === "On request" ? vehicle.price : `AED ${vehicle.price}`}</strong>
                      <small>/ day</small>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="brand-section" id="brands">
          <div className="shell">
            <div className="brand-intro reveal">
              <p className="eyebrow">Browse by marque</p>
              <h2>Every emblem.<br />One standard.</h2>
              <p>
                Icons of design and engineering, personally prepared and
                presented to Rovan standards.
              </p>
            </div>
            <div className="brand-list reveal" role="list">
              {["Range Rover", "Rolls-Royce", "Porsche", "Mercedes-AMG", "Ferrari", "Lamborghini", "Bentley", "McLaren"].map((brand, index) => (
                <a href="#booking" role="listitem" key={brand}>
                  <span>0{index + 1}</span>{brand}<i>→</i>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell category-section">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">Choose your pace</p>
              <h2>Designed around the day.</h2>
            </div>
          </div>
          <div className="category-grid">
            <a className="category-card category-large reveal" href="#booking">
              <img src="/cars/porsche-911.webp" alt="Performance car in a modern Dubai setting" loading="lazy" />
              <span>01</span><div><p>Performance</p><h3>Drive the edge</h3></div><i>↗</i>
            </a>
            <a className="category-card reveal" href="#booking">
              <img src="/cars/rolls-cullinan.webp" alt="Luxury SUV at a private Dubai resort" loading="lazy" />
              <span>02</span><div><p>Signature</p><h3>Arrive composed</h3></div><i>↗</i>
            </a>
            <a className="category-card category-dark reveal" href="#booking">
              <span>03</span><div><p>Grand touring</p><h3>Make distance disappear</h3></div><i>↗</i>
            </a>
          </div>
        </section>

        <section className="manifesto-section">
          <div className="manifesto-media" aria-hidden="true">
            <img src="/cars/rovan-hero.webp" alt="" loading="lazy" />
          </div>
          <div className="shell manifesto-content">
            <p className="eyebrow reveal">Why Rovan</p>
            <h2 className="reveal">Luxury is not the car.<br />It is everything around it.</h2>
            <div className="promise-grid">
              <div className="reveal"><span>01</span><h3>Immaculate by design</h3><p>Every car is inspected, detailed and presented as if it were yours.</p></div>
              <div className="reveal"><span>02</span><h3>Time, respected</h3><p>Precise handovers and direct communication with one dedicated concierge.</p></div>
              <div className="reveal"><span>03</span><h3>Terms, made clear</h3><p>Transparent rates and requirements before you confirm. No unwelcome surprises.</p></div>
              <div className="reveal"><span>04</span><h3>Dubai, delivered</h3><p>Hotel, residence, office or terminal—your vehicle meets you there.</p></div>
            </div>
          </div>
        </section>

        <section className="section shell process-section">
          <div className="process-lead reveal">
            <p className="eyebrow">Effortless from first contact</p>
            <h2>Four moments.<br />One seamless arrival.</h2>
          </div>
          <ol className="process-list">
            <li className="reveal"><strong>01</strong><div><h3>Choose</h3><p>Select a vehicle or let your concierge curate a shortlist around your stay.</p></div></li>
            <li className="reveal"><strong>02</strong><div><h3>Confirm</h3><p>Share your dates and documents. We confirm availability and every term.</p></div></li>
            <li className="reveal"><strong>03</strong><div><h3>Receive</h3><p>Your car arrives prepared at the location and time you choose.</p></div></li>
            <li className="reveal"><strong>04</strong><div><h3>Return</h3><p>We collect the vehicle when the journey is complete. Nothing more to arrange.</p></div></li>
          </ol>
        </section>

        <section className="review-section">
          <div className="shell">
            <div className="review-heading reveal">
              <p className="eyebrow">Guest impressions</p>
              <h2>Service remembered<br />after the drive.</h2>
              <div className="review-score"><strong>4.9</strong><span>★★★★★<small>Guest rating</small></span></div>
            </div>
            <div className="review-grid">
              <blockquote className="reveal"><p>“The car arrived before we did. Perfectly presented, with every detail already handled.”</p><footer><b>KA</b><span>Khalid A.<small>Dubai</small></span></footer></blockquote>
              <blockquote className="reveal"><p>“It felt closer to a hotel concierge than a rental desk. Quiet, fast and exceptionally professional.”</p><footer><b>SM</b><span>Sofia M.<small>London</small></span></footer></blockquote>
              <blockquote className="reveal"><p>“I changed my return time twice. Rovan simply adapted. That ease is why I will return.”</p><footer><b>JP</b><span>James P.<small>Singapore</small></span></footer></blockquote>
            </div>
          </div>
        </section>

        <section className="section shell faq-section" id="faq">
          <div className="faq-title reveal">
            <p className="eyebrow">The essentials</p>
            <h2>Questions,<br />considered.</h2>
            <p>Everything you need before the key is in your hand.</p>
          </div>
          <div className="faq-list reveal">
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary><span>0{index + 1}</span>{question}<i>+</i></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="booking-cta" id="booking">
          <div className="booking-bg" aria-hidden="true"><img src="/cars/rovan-hero.webp" alt="" loading="lazy" /></div>
          <div className="shell booking-inner reveal">
            <img src="/brand/rovan-mark.png" alt="" />
            <p className="eyebrow">Your next arrival</p>
            <h2>Tell us where<br />you want to go.</h2>
            <p>A private concierge will curate the right car and arrange every detail.</p>
            <a className="button button-primary ripple" href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27d%20like%20to%20reserve%20a%20luxury%20car%20in%20Dubai." target="_blank" rel="noreferrer">
              Start on WhatsApp <span>↗</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
