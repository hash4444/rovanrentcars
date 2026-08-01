import type { Metadata } from "next";
import Link from "next/link";
import { Experience } from "../components/Experience";
import { Footer, Navigation, WhatsAppFloat } from "../components/SiteChrome";
import { brands } from "../data/fleet";

export const metadata: Metadata = { title: "Luxury Car Rental Brands in Dubai", description: "Browse Rovan's luxury rental cars by brand, including Land Rover, Porsche, Mercedes-Benz and ROX in Dubai.", alternates: { canonical: "/brands" } };

export default function BrandsPage() {
  return <><Experience /><Navigation /><main><header className="index-hero shell"><nav className="page-breadcrumbs"><Link href="/">Home</Link><span>/</span><b>Brands</b></nav><p className="eyebrow">Browse by marque</p><h1>Exceptional engineering.<br /><span>One Rovan standard.</span></h1><p>Open a brand collection to compare its available cars, specifications and daily rental rates in Dubai.</p></header><section className="index-grid shell" aria-label="Available car brands">{brands.map((brand, index) => <Link className="index-card" href={`/brands/${brand.slug}`} key={brand.slug}><div><img src={brand.image} alt={`${brand.name} rental cars in Dubai`} /></div><span>0{index + 1}</span><p>{brand.count} {brand.count === 1 ? "vehicle" : "vehicles"}</p><h2>{brand.name}</h2><i>Explore the fleet ↗</i></Link>)}</section><section className="seo-editorial shell"><div><p className="eyebrow">By brand</p><h2>Your preferred marque,<br />delivered in Dubai.</h2></div><div><p>Discover luxury cars from renowned automotive brands without navigating a conventional rental desk. Each Rovan brand page shows the current models available, transparent daily rates and essential specifications.</p><p>Need a model not shown online? Our concierge can help source the right vehicle for your dates.</p></div></section></main><Footer /><WhatsAppFloat /></>;
}
