import Link from "next/link";

export function Navigation() {
  return (
    <header className="site-nav">
      <div className="nav-inner shell">
        <Link className="brand" href="/" aria-label="Rovan Car Rental home">
          <img src="/brand/rovan-mark.png" alt="" width="48" height="48" />
          <span>ROVAN<small>CAR RENTAL</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/#fleet">Collection</Link>
          <Link href="/#brands">Brands</Link>
          <Link href="/#booking">Services</Link>
          <Link href="/#faq">About</Link>
        </nav>
        <a className="nav-cta ripple" href="https://wa.me/971559215217?text=Hello%20Rovan%2C%20I%27d%20like%20to%20reserve%20a%20car." target="_blank" rel="noreferrer">
          Reserve a car <span>↗</span>
        </a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><i /><i /></summary>
          <div>
            <Link href="/#fleet">Collection</Link>
            <Link href="/#brands">Brands</Link>
            <Link href="/#booking">Services</Link>
            <Link href="/#faq">About</Link>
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
        <div className="footer-column"><p>Discover</p><Link href="/#fleet">The collection</Link><Link href="/#brands">Our brands</Link><Link href="/#booking">Long-term rental</Link><Link href="/#booking">Airport delivery</Link></div>
        <div className="footer-column"><p>Rovan</p><Link href="/#faq">Our standard</Link><Link href="/#faq">Rental requirements</Link><Link href="/#faq">Frequently asked</Link><Link href="/#booking">Contact</Link></div>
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
