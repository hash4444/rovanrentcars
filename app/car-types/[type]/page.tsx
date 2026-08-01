import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Experience } from "../../components/Experience";
import { FleetCatalog } from "../../components/FleetCatalog";
import { Footer, Navigation, WhatsAppFloat } from "../../components/SiteChrome";
import { carTypes, fleet, getCarType } from "../../data/fleet";

export function generateStaticParams() { return carTypes.map((type) => ({ type: type.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> { const { type: slug } = await params; const type = getCarType(slug); if (!type) return {}; return { title: `${type.name} Rental Dubai`, description: `Rent ${type.name.toLowerCase()} in Dubai with Rovan. Compare premium vehicles, specifications and daily rates with private delivery.`, alternates: { canonical: `/car-types/${slug}` } }; }

export default async function CarTypePage({ params }: { params: Promise<{ type: string }> }) {
  const { type: slug } = await params; const type = getCarType(slug); if (!type) notFound(); const cars = fleet.filter((vehicle) => vehicle.typeSlug === slug);
  return <><Experience /><Navigation /><main><header className="market-hero"><div className="market-hero-image"><img src={type.image} alt={`${type.name} for rental in Dubai`} /></div><div className="shell market-hero-content"><nav className="page-breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/car-types">Car types</Link><span>/</span><b>{type.name}</b></nav><p className="eyebrow">{cars.length} vehicles available</p><h1>{type.name}<br /><span>for Dubai.</span></h1><p>{type.description}</p></div></header><FleetCatalog initialType={slug} compactHeader /><section className="seo-editorial shell"><div><p className="eyebrow">{type.name} rental Dubai</p><h2>Selected for the way<br />you want to move.</h2></div><div><p>Compare Rovan&apos;s {type.name.toLowerCase()} by brand, specifications and daily price. Weekly and monthly rates are available on request, with delivery to hotels, homes, offices and airport terminals across Dubai.</p><p>Contact our concierge with your dates for live availability and clear rental requirements.</p></div></section></main><Footer /><WhatsAppFloat /></>;
}
