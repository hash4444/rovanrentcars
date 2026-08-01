import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Navigation, WhatsAppFloat } from "../components/SiteChrome";
import { locations } from "../data/content";

export const metadata: Metadata = { title: "Luxury Car Delivery Locations in Dubai", description: "Rovan luxury car rental delivery across Downtown Dubai, Dubai Marina, Palm Jumeirah, JBR, Business Bay and Dubai Airport.", alternates: { canonical: "/locations" } };
export default function LocationsPage() { return <><Navigation /><main><header className="index-hero shell"><nav className="page-breadcrumbs"><Link href="/">Home</Link><span>/</span><b>Locations</b></nav><p className="eyebrow">Delivery across Dubai</p><h1>Luxury cars,<br /><span>where you need them.</span></h1><p>Explore delivery information for Dubai&apos;s principal hotel, residential, business and airport districts.</p></header><section className="location-index shell">{locations.map((location, index) => <Link href={`/locations/${location.slug}`} key={location.slug}><span>0{index + 1}</span><div><h2>{location.name}</h2><p>{location.description}</p></div><i>Explore location ↗</i></Link>)}</section></main><Footer /><WhatsAppFloat /></> }
