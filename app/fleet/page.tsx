import type { Metadata } from "next";
import Link from "next/link";
import { Experience } from "../components/Experience";
import { FleetCatalog } from "../components/FleetCatalog";
import { Footer, Navigation, WhatsAppFloat } from "../components/SiteChrome";
import { fleet } from "../data/fleet";

export const metadata: Metadata = {
  title: "Luxury Car Rental Fleet in Dubai",
  description: "Explore Rovan's luxury car rental fleet in Dubai. Compare Range Rover, Porsche, Mercedes-AMG and ROX models by type and daily rate.",
  alternates: { canonical: "/fleet" },
};

export default async function FleetPage({ searchParams }: { searchParams: Promise<{ brand?: string; type?: string; budget?: string; seats?: string }> }) {
  const filters = await searchParams;
  const itemList = { "@context": "https://schema.org", "@type": "ItemList", name: "Rovan luxury car rental fleet", itemListElement: fleet.map((vehicle, index) => ({ "@type": "ListItem", position: index + 1, url: `https://rovanrentcars.com/fleet/${vehicle.slug}`, name: `${vehicle.year} ${vehicle.name}` })) };
  return <>
    <Experience /><Navigation />
    <main>
      <header className="market-hero"><div className="market-hero-image"><img src="/cars/rovan-hero.webp" alt="Rovan luxury car rental fleet in Dubai" /></div><div className="shell market-hero-content"><nav className="page-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Fleet</b></nav><p className="eyebrow">The complete collection</p><h1>Luxury car rental<br /><span>in Dubai.</span></h1><p>Compare a considered fleet of luxury SUVs and performance cars, with daily, weekly and monthly arrangements.</p></div></header>
      <FleetCatalog initialBrand={filters.brand || "all"} initialType={filters.type || "all"} initialMaxPrice={Number(filters.budget) || 5000} initialSeats={Number(filters.seats) || 0} />
      <section className="seo-editorial shell"><div><p className="eyebrow">Rovan fleet</p><h2>Choose the car.<br />We handle the rest.</h2></div><div><p>Rovan offers luxury car rental in Dubai with delivery to hotels, residences, offices and airport terminals. Browse by brand, body style or price, then speak directly with a concierge to confirm availability.</p><p>Every booking includes clear rental terms and a carefully prepared vehicle. UAE residents and international visitors are welcome, subject to the appropriate driving documents.</p></div></section>
    </main><Footer /><WhatsAppFloat />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
  </>;
}
