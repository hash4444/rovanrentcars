import Link from "next/link";
import { brands } from "../data/fleet";

export function Navigation() {
  return (
    <header className="site-nav">
      <div className="nav-inner shell">
        <Link className="brand" href="/" aria-label="Rovan Car Rental home">
          <img src="/brand/rovan-mark.png" alt="" width="48" height="48" />
          <span>ROVAN<small>CAR RENTAL</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/">Home</Link>
          <Link href="/fleet">Fleet</Link>
          <div className="nav-dropdown"><Link href="/car-types">Categories <span>⌄</span></Link><div><Link href="/car-types/luxury">Luxury cars</Link><Link href="/car-types/suv">SUV cars</Link><Link href="/car-types/sports">Sports cars</Link><Link href="/car-types">View all categories →</Link></div></div>
          <div className="nav-dropdown brand-dropdown">
            <Link href="/brands">Brands <span>⌄</span></Link>
            <div className="brand-mega">
              <div className="brand-mega-head"><span>Rovan marques</span><p>Select a brand to explore its available fleet.</p></div>
              <div className="brand-mega-grid">
                {brands.map((item, index) => (
                  <Link href={`/brands/${item.slug}`} className="brand-mega-card" key={item.slug}>
                    <img src={item.image} alt="" width="220" height="130" />
                    <span>0{index + 1}</span>
                    <div><strong>{item.name}</strong><small>{item.count} {item.count === 1 ? "vehicle" : "vehicles"}</small></div>
                    <i>↗</i>
                  </Link>
                ))}
              </div>
              <Link className="brand-mega-all" href="/brands">Explore all brands <span>→</span></Link>
            </div>
          </div>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="nav-actions"><a className="nav-phone" href="tel:+971559215217">+971 55 921 5217</a><a className="nav-wa" href="https://wa.me/971559215217?text=Hello%20Rovan" aria-label="WhatsApp Rovan">WA</a><a className="nav-cta ripple" href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27d%20like%20to%20reserve%20a%20car." target="_blank" rel="noreferrer">Book now <span>↗</span></a></div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><i /><i /></summary>
          <div>
            <Link href="/">Home</Link>
            <Link href="/fleet">Fleet</Link>
            <Link href="/car-types">Categories</Link>
            <Link href="/brands">Brands</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
            <a href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27d%20like%20to%20reserve%20a%20car.">Reserve a car</a>
          </div>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-brand">
          <img src="/brand/rovan-lockup.png" alt="Rovan Car Rental" width="240" height="178" />
          <p>Exceptional cars.<br />Considered service.</p>
        </div>
        <div className="footer-column"><p>Discover</p><Link href="/fleet">The collection</Link><Link href="/brands">Our brands</Link><Link href="/car-types">Categories</Link><Link href="/locations">Delivery locations</Link></div>
        <div className="footer-column"><p>Rovan</p><Link href="/about">About Rovan</Link><Link href="/blog">Journal</Link><Link href="/#faq">Rental FAQ</Link><Link href="/contact">Contact</Link></div>
        <div className="footer-column footer-contact"><p>Private concierge</p><a href="https://wa.me/971559215217?text=Hello%20Rovan">+971 55 921 5217 ↗</a><a href="mailto:rovanrental@gmail.com">rovanrental@gmail.com</a><span>Available 24 hours</span><span>Dubai, United Arab Emirates</span></div>
      </div>
      <div className="shell footer-bottom"><span>© 2026 Rovan Car Rental</span><div><a href="#">Privacy</a><a href="#">Rental terms</a><a href="#">Instagram ↗</a></div><span>Dubai · UAE</span></div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27d%20like%20to%20reserve%20a%20car." target="_blank" rel="noreferrer" aria-label="Contact Rovan on WhatsApp">
      <span>WA</span><i>Concierge</i>
    </a>
  );
}
