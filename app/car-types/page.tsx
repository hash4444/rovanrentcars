import type { Metadata } from "next";
import Link from "next/link";
import { Experience } from "../components/Experience";
import { Footer, Navigation, WhatsAppFloat } from "../components/SiteChrome";
import { carTypes, fleet } from "../data/fleet";

export const metadata: Metadata = { title: "Luxury Car Types for Rent in Dubai", description: "Browse luxury, SUV and sports cars for rent in Dubai. Compare Rovan vehicles and daily rates by car type.", alternates: { canonical: "/car-types" } };

export default function CarTypesPage() {
  return <><Experience /><Navigation /><main><header className="index-hero shell"><nav className="page-breadcrumbs"><Link href="/">Home</Link><span>/</span><b>Car types</b></nav><p className="eyebrow">Choose your drive</p><h1>A car for every<br /><span>Dubai occasion.</span></h1><p>Explore Rovan&apos;s fleet by body style, from commanding SUVs to focused sports cars and refined luxury models.</p></header><section className="type-index shell">{carTypes.map((type, index) => { const count = fleet.filter((vehicle) => vehicle.typeSlug === type.slug).length; return <Link href={`/car-types/${type.slug}`} className="type-index-card" key={type.slug}><img src={type.image} alt={`${type.name} for rent in Dubai`} /><div><span>0{index + 1} · {count} vehicles</span><h2>{type.name}</h2><p>{type.description}</p><i>Browse {type.name.toLowerCase()} ↗</i></div></Link>; })}</section><section className="seo-editorial shell"><div><p className="eyebrow">The right category</p><h2>Match the vehicle<br />to the moment.</h2></div><div><p>Choose an SUV for family space and confident comfort, a sports car for a memorable drive, or a luxury model for polished arrivals. Every category page can be filtered further by brand and daily rate.</p><p>Rovan delivers across Dubai and offers daily, weekly and monthly rental options.</p></div></section></main><Footer /><WhatsAppFloat /></>;
}
