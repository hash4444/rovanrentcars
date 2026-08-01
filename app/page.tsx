import type { Metadata } from "next";
import Link from "next/link";
import { Experience } from "./components/Experience";
import { FleetSearch } from "./components/FleetSearch";
import { Footer, Navigation, WhatsAppFloat } from "./components/SiteChrome";
import { articles, locations } from "./data/content";
import { brands, carTypes, fleet } from "./data/fleet";

export const metadata: Metadata = {
  title: { absolute: "Luxury Car Rental Dubai | Rovan Car Rental" },
  description: "Rent luxury cars, sports cars and premium SUVs in Dubai with Rovan. Explore transparent daily rates and arrange 24/7 delivery across Dubai.",
  alternates: { canonical: "/" },
};

const faqs = [
  ["What documents do I need to rent a car in Dubai?", "UAE residents generally need a valid UAE driving licence and Emirates ID. Visitors should prepare a passport, visit visa, home-country licence and an international driving permit where required."],
  ["Can Rovan deliver to my hotel or Dubai Airport?", "Yes. Delivery can be arranged to hotels, residences, offices and agreed airport meeting points across Dubai, subject to availability and access."],
  ["Are daily, weekly and monthly rentals available?", "Yes. Rovan offers daily, weekly and monthly rental arrangements. Longer bookings may receive a preferred rate confirmed by your concierge."],
  ["Is insurance included in the rental price?", "Basic insurance is included. Your booking confirmation will explain the coverage, mileage allowance, deposit and any optional protection before you reserve."],
  ["How quickly can a vehicle be delivered?", "Many available cars can be prepared for same-day delivery. Exact timing depends on the vehicle, documents and delivery location."],
];

export default function Home() {
  const featured = fleet.slice(0, 6);
  const organization = { "@context": "https://schema.org", "@type": ["AutoRental", "LocalBusiness"], "@id": "https://rovanrentcars.com/#business", name: "Rovan Car Rental", url: "https://rovanrentcars.com", telephone: "+971559215217", email: "rovanrental@gmail.com", address: { "@type": "PostalAddress", streetAddress: "Danat Al Mamzar Building, Hor Al Anz East", addressLocality: "Dubai", addressCountry: "AE" }, areaServed: { "@type": "City", name: "Dubai" }, openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" }], priceRange: "AED 700–4,200 per day" };
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) };

  return <><Experience /><div className="page-loader" aria-hidden="true"><img src="/brand/rovan-mark.png" alt="" /><span /></div><Navigation /><main>
    <section className="hero new-hero" aria-labelledby="home-title">
      <div className="hero-media"><img src="/cars/rovan-hero.webp" alt="Range Rover luxury car available for rent in Dubai" width="2400" height="959" fetchPriority="high" /></div><div className="hero-shade" />
      <div className="shell new-hero-content"><p className="eyebrow hero-sequence">Dubai · United Arab Emirates</p><h1 id="home-title" className="hero-sequence">Luxury,<br /><span>delivered.</span></h1><p className="hero-sequence">Drive Dubai&apos;s most distinctive luxury and performance cars, prepared personally and delivered wherever your journey begins.</p><div className="new-hero-actions hero-sequence"><Link className="button button-primary" href="/fleet">Browse the fleet <span>→</span></Link><a className="button button-quiet" href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27d%20like%20to%20reserve%20a%20car.">Reserve now <span>↗</span></a></div><div className="new-trust hero-sequence"><div><strong>5.0</strong><span>Google rating</span></div><div><strong>24/7</strong><span>Concierge & delivery</span></div><div><strong>UAE</strong><span>Resident & visitor rentals</span></div><div><strong>Clear</strong><span>Terms before booking</span></div></div></div>
    </section>

    <section className="marque-strip" aria-label="Available car brands"><div className="marque-track">{[...brands, ...brands].map((brand, index) => <Link href={`/brands/${brand.slug}`} key={`${brand.slug}-${index}`}><span>{brand.name}</span><small>{brand.count} {brand.count === 1 ? "car" : "cars"}</small></Link>)}</div></section>
    <FleetSearch />

    <section className="home-block shell"><div className="home-heading"><div><p className="eyebrow">Browse by category</p><h2>Choose the character<br />of the drive.</h2></div><Link href="/car-types">All categories <span>→</span></Link></div><div className="home-categories">{carTypes.map((type, index) => <Link href={`/car-types/${type.slug}`} className="home-category" key={type.slug}><img src={type.image} alt={`${type.name} for rent in Dubai`} width="900" height="650" loading="lazy" /><span>0{index + 1}</span><div><p>{fleet.filter((car) => car.typeSlug === type.slug).length} available</p><h3>{type.name}</h3></div><i>↗</i></Link>)}</div></section>

    <section className="featured-block"><div className="shell"><div className="home-heading"><div><p className="eyebrow">Available today</p><h2>Featured luxury<br />and performance cars.</h2></div><p>Handpicked from Rovan&apos;s live collection, with direct booking and delivery across Dubai.</p></div><div className="home-fleet-grid">{featured.slice(0, 3).map((car) => <article className="home-car-card" key={car.slug}><Link href={`/fleet/${car.slug}`} className="home-car-image"><img src={car.image} alt={`${car.year} ${car.name} rental Dubai`} width="1000" height="700" loading="lazy" /><b>Available</b></Link><div className="home-car-info"><p>{car.brand} · {car.year}</p><div><h3>{car.name}</h3><strong>AED {car.price.toLocaleString()}<small>/ day</small></strong></div><ul><li>{car.engine}</li><li>{car.seats} seats</li><li>{car.transmission}</li><li>{car.drive}</li></ul><div className="home-car-actions"><a href={`https://wa.me/971559215217?text=${encodeURIComponent(`Hello Rovan, I'd like to reserve the ${car.year} ${car.name}.`)}`}>Reserve now</a><Link href={`/fleet/${car.slug}`}>View details →</Link></div></div></article>)}</div><Link className="collection-link" href="/fleet">Explore all {fleet.length} vehicles <span>→</span></Link></div></section>

    <section className="why-home shell"><div className="why-lead"><p className="eyebrow">Why Rovan</p><h2>Luxury is how<br />everything is handled.</h2><p>From the first message to final collection, every detail is considered around your time in Dubai.</p></div><div className="why-grid">{[["01","Private delivery","Your vehicle delivered to an agreed Dubai hotel, residence, office or airport meeting point."],["02","Clear rental terms","Price, insurance, mileage and document requirements confirmed before you reserve."],["03","Prepared personally","Every car is inspected, cleaned and presented to Rovan standards before handover."],["04","24/7 concierge","A direct point of contact is available throughout your rental in the UAE."]].map(([number,title,copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section className="home-brands"><div className="shell"><div className="home-heading"><div><p className="eyebrow">Rovan marques</p><h2>Icons of engineering.<br />Ready in Dubai.</h2></div><Link href="/brands">Browse all brands <span>→</span></Link></div><div className="home-brand-grid">{brands.map((brand) => <Link href={`/brands/${brand.slug}`} key={brand.slug}><img src={brand.image} alt={`${brand.name} rental fleet Dubai`} width="600" height="380" loading="lazy" /><div><p>{brand.count} {brand.count === 1 ? "vehicle" : "vehicles"}</p><h3>{brand.name}</h3></div><i>↗</i></Link>)}</div></div></section>

    <section className="home-locations shell"><div className="home-heading"><div><p className="eyebrow">Delivery across Dubai</p><h2>Your car meets<br />you there.</h2></div><p>Dedicated local landing pages make the collection easy to discover and give clients practical delivery information.</p></div><div className="location-links">{locations.map((location, index) => <Link href={`/locations/${location.slug}`} key={location.slug}><span>0{index + 1}</span><h3>{location.name}</h3><i>→</i></Link>)}</div></section>

    <section className="editorial-home"><div className="shell"><div className="home-heading"><div><p className="eyebrow">Rovan journal</p><h2>Drive Dubai<br />with context.</h2></div><Link href="/blog">Read the journal <span>→</span></Link></div><div className="article-grid">{articles.slice(0, 3).map((article) => <article key={article.slug}><Link href={`/blog/${article.slug}`}><img src={article.image} alt={article.title} width="900" height="600" loading="lazy" /><p>{article.category} · {article.readTime}</p><h3>{article.title}</h3><span>Read guide →</span></Link></article>)}</div></div></section>

    <section className="faq-home shell" id="faq"><div><p className="eyebrow">Rental essentials</p><h2>Everything to know<br />before the key.</h2></div><div className="faq-list">{faqs.map(([question,answer], index) => <details key={question} open={index === 0}><summary><span>0{index + 1}</span>{question}<i>+</i></summary><p>{answer}</p></details>)}</div></section>
    <section className="final-home-cta" id="booking"><img src="/cars/porsche-911.webp" alt="" loading="lazy" /><div className="shell"><p className="eyebrow">Your next arrival</p><h2>Your dream car<br />is waiting.</h2><p>Tell us your dates, location and preferred model. A Rovan concierge will take it from there.</p><a className="button button-primary" href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27d%20like%20to%20reserve%20a%20luxury%20car%20in%20Dubai.">Reserve today <span>↗</span></a></div></section>
  </main><Footer /><WhatsAppFloat /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} /></>;
}
