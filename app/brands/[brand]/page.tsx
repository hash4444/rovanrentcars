import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Experience } from "../../components/Experience";
import { FleetCatalog } from "../../components/FleetCatalog";
import { Footer, Navigation, WhatsAppFloat } from "../../components/SiteChrome";
import { brands, fleet, getBrand } from "../../data/fleet";

export function generateStaticParams() { return brands.map((brand) => ({ brand: brand.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> { const { brand: slug } = await params; const brand = getBrand(slug); if (!brand) return {}; return { title: `${brand.name} Car Rental Dubai`, description: `Rent a ${brand.name} in Dubai with Rovan. Compare available models, specifications and daily rates with private delivery and 24/7 concierge service.`, alternates: { canonical: `/brands/${slug}` } }; }

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const { brand: slug } = await params; const brand = getBrand(slug); if (!brand) notFound(); const cars = fleet.filter((vehicle) => vehicle.brandSlug === slug);
  const jsonLd = { "@context": "https://schema.org", "@type": "ItemList", name: `${brand.name} car rental Dubai`, itemListElement: cars.map((vehicle, index) => ({ "@type": "ListItem", position: index + 1, url: `https://rovanrentcars.com/fleet/${vehicle.slug}`, name: `${vehicle.year} ${vehicle.name}` })) };
  return <><Experience /><Navigation /><main><header className="market-hero market-hero-brand"><div className="market-hero-image"><img src={brand.image} alt={`${brand.name} luxury car rental in Dubai`} /></div><div className="shell market-hero-content"><nav className="page-breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/brands">Brands</Link><span>/</span><b>{brand.name}</b></nav><p className="eyebrow">{brand.count} {brand.count === 1 ? "model" : "models"} available</p><h1>Rent {brand.name}<br /><span>in Dubai.</span></h1><p>Explore Rovan&apos;s {brand.name} collection and compare daily rates, specifications and availability.</p></div></header><FleetCatalog initialBrand={slug} compactHeader /><section className="seo-editorial shell"><div><p className="eyebrow">{brand.name} rental Dubai</p><h2>Engineered presence.<br />Delivered personally.</h2></div><div><p>Reserve a {brand.name} with Rovan for business travel, a weekend in Dubai or a longer stay. Daily, weekly and monthly rental arrangements are available, with delivery across Dubai subject to confirmation.</p><p>Send your preferred car and dates to our concierge for live availability, documentation requirements and a complete quotation.</p></div></section></main><Footer /><WhatsAppFloat /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></>;
}
