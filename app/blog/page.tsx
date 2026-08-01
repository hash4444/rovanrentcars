import type { Metadata } from "next";
import Link from "next/link";
import { Experience } from "../components/Experience";
import { Footer, Navigation, WhatsAppFloat } from "../components/SiteChrome";
import { articles } from "../data/content";

export const metadata: Metadata = { title: "Dubai Luxury Car Rental Guides", description: "Practical Dubai driving guides, luxury car comparisons and rental advice from the Rovan journal.", alternates: { canonical: "/blog" } };
export default function BlogPage() { return <><Experience /><Navigation /><main><header className="index-hero shell"><nav className="page-breadcrumbs"><Link href="/">Home</Link><span>/</span><b>Journal</b></nav><p className="eyebrow">Rovan editorial</p><h1>Dubai, driven<br /><span>with context.</span></h1><p>Useful, original guidance for choosing the right car and navigating a luxury rental in Dubai.</p></header><section className="journal-grid shell">{articles.map((article, index) => <article className={index === 0 ? "journal-featured" : ""} key={article.slug}><Link href={`/blog/${article.slug}`}><img src={article.image} alt={article.title} width="1200" height="800" /><div><p>{article.category} · {article.readTime}</p><h2>{article.title}</h2><span>{article.excerpt}</span><i>Read article →</i></div></Link></article>)}</section></main><Footer /><WhatsAppFloat /></> }
