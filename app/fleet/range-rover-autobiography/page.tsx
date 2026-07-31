import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "../../components/BookingForm";
import { Experience } from "../../components/Experience";
import { Footer, Navigation, WhatsAppFloat } from "../../components/SiteChrome";

export const metadata: Metadata = {
  title: "Rent Range Rover Vogue 2025 in Dubai",
  description: "Reserve the 2025 Range Rover Vogue in Dubai from AED 1,400/day with private delivery and 24/7 Rovan concierge service.",
};

const detailFaqs = [
  ["What is included in the daily rate?", "The rate includes basic insurance, 250 km per day and private delivery within Dubai. Your concierge will confirm VAT, deposits and any optional coverage before booking."],
  ["Is a security deposit required?", "Selected Rovan vehicles are available without a deposit. Your concierge will confirm the exact policy for this vehicle and rental period before you reserve."],
  ["Can tourists rent this Range Rover?", "Yes. Visitors typically need a passport, visit visa, valid home-country driving licence and an international driving permit where required."],
  ["Can the vehicle be delivered to Dubai Airport?", "Yes. Airport, hotel, residence and office delivery can be arranged around your arrival time."],
];

export default function VehiclePage() {
  const vehicleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "2025 Range Rover Vogue Rental Dubai",
    description: "Luxury Range Rover Vogue rental in Dubai with private delivery.",
    image: ["/cars/rovan-hero.webp"],
    brand: { "@type": "Brand", name: "Land Rover" },
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: "1400",
      availability: "https://schema.org/InStock",
      category: "Car rental",
    },
  };

  return (
    <>
      <Experience />
      <Navigation />
      <main>
        <section className="vehicle-hero">
          <img src="/cars/rovan-hero.webp" alt="Black 2025 Range Rover Vogue at a private Dubai venue" fetchPriority="high" />
          <div className="vehicle-hero-shade" />
          <div className="shell vehicle-hero-content reveal">
            <div className="breadcrumbs"><Link href="/">Rovan</Link><span>/</span><Link href="/#fleet">Collection</Link><span>/</span><b>Range Rover Vogue</b></div>
            <p className="eyebrow">2025 · Luxury SUV</p>
            <h1>Range Rover<br /><span>Vogue.</span></h1>
            <div className="vehicle-hero-bottom">
              <div className="vehicle-price"><small>From</small><strong>AED 1,400</strong><span>/ day</span></div>
              <a className="button button-primary ripple" href="#reserve">Check availability <span>↓</span></a>
            </div>
          </div>
        </section>

        <section className="vehicle-intro shell">
          <div className="vehicle-intro-copy reveal">
            <p className="eyebrow">Commanding, without asking</p>
            <h2>Quiet authority.<br />Dubai capability.</h2>
            <p>Few vehicles move between grand hotel arrivals, city meetings and open-road escapes with this much ease. The Vogue brings a composed cabin, effortless performance and unmistakable presence to every part of the day.</p>
          </div>
          <dl className="spec-grid reveal">
            <div><dt>Engine</dt><dd>V8</dd></div>
            <div><dt>Transmission</dt><dd>Automatic</dd></div>
            <div><dt>Seats</dt><dd>5</dd></div>
            <div><dt>Drive</dt><dd>All-wheel</dd></div>
            <div><dt>Doors</dt><dd>5</dd></div>
            <div><dt>Fuel</dt><dd>Petrol</dd></div>
          </dl>
        </section>

        <section className="gallery shell" aria-label="Range Rover Vogue gallery">
          <figure className="gallery-main reveal"><img src="/cars/rovan-hero.webp" alt="Range Rover Vogue front three-quarter view" loading="lazy" /></figure>
          <figure className="gallery-crop gallery-crop-one reveal"><img src="/cars/rovan-hero.webp" alt="Range Rover Vogue exterior detail" loading="lazy" /></figure>
          <figure className="gallery-crop gallery-crop-two reveal"><img src="/cars/rovan-hero.webp" alt="Range Rover Vogue side profile detail" loading="lazy" /></figure>
        </section>

        <section className="rates-section">
          <div className="shell">
            <div className="rates-heading reveal"><p className="eyebrow">Flexible arrangements</p><h2>Stay for the day.<br />Or make it yours for longer.</h2><p>Indicative rates shown below. Final pricing is confirmed against dates, availability and delivery requirements.</p></div>
            <div className="rate-grid">
              <article className="rate-card reveal"><p>Daily</p><strong>AED 1,400</strong><span>per 24 hours</span><ul><li>250 km included</li><li>Basic insurance</li><li>Dubai delivery</li></ul><a href="#reserve">Select daily <span>→</span></a></article>
              <article className="rate-card rate-featured reveal"><p>Weekly <b>Preferred</b></p><strong>AED 8,400</strong><span>per 7 days</span><ul><li>1,750 km included</li><li>Basic insurance</li><li>Priority delivery</li></ul><a href="#reserve">Select weekly <span>→</span></a></article>
              <article className="rate-card reveal"><p>Monthly</p><strong>On request</strong><span>tailored to your stay</span><ul><li>Flexible mileage</li><li>Dedicated concierge</li><li>Scheduled care</li></ul><a href="#reserve">Request a quote <span>→</span></a></article>
            </div>
          </div>
        </section>

        <section className="features-section shell">
          <div className="feature-image reveal"><img src="/cars/rovan-hero.webp" alt="Range Rover Vogue illuminated at night" loading="lazy" /></div>
          <div className="feature-content reveal">
            <p className="eyebrow">Selected features</p>
            <h2>Every detail,<br />in its place.</h2>
            <ul className="feature-list"><li>Executive rear seating</li><li>Panoramic glass roof</li><li>Meridian surround sound</li><li>Four-zone climate control</li><li>Adaptive air suspension</li><li>Wireless Apple CarPlay</li><li>360° parking camera</li><li>Premium leather cabin</li></ul>
          </div>
        </section>

        <section className="requirements-section">
          <div className="shell requirements-grid">
            <div className="requirements-title reveal"><p className="eyebrow">Before the handover</p><h2>Simple requirements.<br />Clear from the start.</h2><p>Your concierge reviews documents in advance, so delivery remains a moment—not a process.</p></div>
            <div className="requirement-card reveal"><span>UAE residents</span><h3>What to prepare</h3><ul><li>Emirates ID or passport</li><li>Valid UAE driving licence</li><li>Minimum age of 21</li></ul></div>
            <div className="requirement-card reveal"><span>International guests</span><h3>What to prepare</h3><ul><li>Passport and visit visa</li><li>Home-country driving licence</li><li>International permit, where required</li></ul></div>
          </div>
        </section>

        <section className="reserve-section shell" id="reserve">
          <div className="reserve-copy reveal"><p className="eyebrow">Reserve the Vogue</p><h2>Your Range Rover,<br />where you need it.</h2><p>Share the essentials. A Rovan concierge will confirm availability, final pricing and delivery timing personally.</p><a className="direct-wa" href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27m%20interested%20in%20the%202025%20Range%20Rover%20Vogue." target="_blank" rel="noreferrer"><b>WA</b><span>Prefer WhatsApp?<small>Start a conversation ↗</small></span></a></div>
          <div className="reserve-form-wrap reveal"><BookingForm /></div>
        </section>

        <section className="similar-section section shell">
          <div className="section-heading reveal"><div><p className="eyebrow">You may also consider</p><h2>More ways to arrive.</h2></div></div>
          <div className="similar-grid">
            <Link href="/#booking" className="similar-card reveal"><img src="/cars/porsche-911.webp" alt="Porsche 911 Carrera" loading="lazy" /><div><p>Performance</p><h3>Porsche 911 Carrera</h3><span>From <b>AED 1,500</b> / day</span></div></Link>
            <Link href="/#booking" className="similar-card reveal"><img src="/cars/rolls-cullinan.webp" alt="Rolls-Royce Cullinan" loading="lazy" /><div><p>Signature</p><h3>Rolls-Royce Cullinan</h3><span>Price <b>on request</b></span></div></Link>
          </div>
        </section>

        <section className="section shell faq-section vehicle-faq">
          <div className="faq-title reveal"><p className="eyebrow">Before you reserve</p><h2>Vogue rental<br />questions.</h2></div>
          <div className="faq-list reveal">
            {detailFaqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>0{index + 1}</span>{question}<i>+</i></summary><p>{answer}</p></details>)}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <div className="mobile-booking-bar"><a href="#reserve">Check availability</a><a href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27m%20interested%20in%20the%202025%20Range%20Rover%20Vogue.">WhatsApp</a></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleJsonLd) }} />
    </>
  );
}
