"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { brands, fleet, type Vehicle } from "../data/fleet";

type FleetCatalogProps = {
  initialBrand?: string;
  initialType?: string;
  initialMaxPrice?: number;
  initialSeats?: number;
  compactHeader?: boolean;
};

function VehicleListingCard({ vehicle }: { vehicle: Vehicle }) {
  const message = encodeURIComponent(`Hello Rovan, I'm interested in the ${vehicle.year} ${vehicle.name}.`);
  return (
    <article className="listing-card">
      <Link className="listing-image" href={`/fleet/${vehicle.slug}`} aria-label={`View ${vehicle.name}`}>
        <img src={vehicle.image} alt={`${vehicle.year} ${vehicle.name} luxury car rental in Dubai`} loading="lazy" />
        <span>{vehicle.brand}</span>
        <i>View details ↗</i>
      </Link>
      <div className="listing-body">
        <div className="listing-title"><div><p>{vehicle.type} · {vehicle.year}</p><h2>{vehicle.name}</h2></div><div className="listing-price"><strong>AED {vehicle.price.toLocaleString()}</strong><small>/ day</small></div></div>
        <dl className="listing-specs"><div><dt>Engine</dt><dd>{vehicle.engine}</dd></div><div><dt>Drive</dt><dd>{vehicle.drive}</dd></div><div><dt>Doors</dt><dd>{vehicle.doors}</dd></div><div><dt>Seats</dt><dd>{vehicle.seats}</dd></div></dl>
        <div className="listing-actions"><Link href={`/fleet/${vehicle.slug}`}>View vehicle <span>→</span></Link><a href={`https://wa.me/971559215217?text=${message}`} target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a></div>
      </div>
    </article>
  );
}

export function FleetCatalog({ initialBrand = "all", initialType = "all", initialMaxPrice = 5000, initialSeats = 0, compactHeader = false }: FleetCatalogProps) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState(initialBrand);
  const [type, setType] = useState(initialType);
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [seats, setSeats] = useState(initialSeats);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return fleet
      .filter((vehicle) => brand === "all" || vehicle.brandSlug === brand)
      .filter((vehicle) => type === "all" || vehicle.typeSlug === type)
      .filter((vehicle) => vehicle.price <= maxPrice)
      .filter((vehicle) => !seats || vehicle.seats >= seats)
      .filter((vehicle) => !normalized || `${vehicle.name} ${vehicle.brand} ${vehicle.type}`.toLowerCase().includes(normalized))
      .sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : b.year - a.year);
  }, [brand, maxPrice, query, seats, sort, type]);

  const clear = () => { setQuery(""); setBrand("all"); setType("all"); setMaxPrice(5000); setSeats(0); setSort("featured"); };

  return (
    <section className={`marketplace ${compactHeader ? "marketplace-compact" : ""}`}>
      <div className="shell marketplace-toolbar">
        <div><strong>{results.length.toString().padStart(2, "0")}</strong><span>vehicles matched</span></div>
        <button className="mobile-refine" type="button" onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen}>Refine results <span>{filtersOpen ? "×" : "+"}</span></button>
        <label className="sort-control"><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort fleet"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
      </div>
      <div className="shell marketplace-layout">
        <aside className={`filter-panel ${filtersOpen ? "is-open" : ""}`} aria-label="Fleet filters">
          <div className="filter-head"><h2>Refine</h2><button type="button" onClick={clear}>Reset</button></div>
          <label className="search-filter"><span>Search the fleet</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search make or model" /></label>
          <fieldset><legend>Car type</legend><div className="type-filters"><button className={type === "all" ? "active" : ""} onClick={() => setType("all")} type="button">All</button>{["luxury", "suv", "sports"].map((item) => <button className={type === item ? "active" : ""} onClick={() => setType(item)} type="button" key={item}>{item}</button>)}</div></fieldset>
          <fieldset><legend>Brand</legend><div className="brand-filters"><label><input type="radio" name="brand" checked={brand === "all"} onChange={() => setBrand("all")} /><span>All brands</span><small>{fleet.length}</small></label>{brands.map((item) => <label key={item.slug}><input type="radio" name="brand" checked={brand === item.slug} onChange={() => setBrand(item.slug)} /><span>{item.name}</span><small>{item.count}</small></label>)}</div></fieldset>
          <fieldset><legend>Seats</legend><div className="type-filters"><button className={seats === 0 ? "active" : ""} onClick={() => setSeats(0)} type="button">Any</button>{[2, 4, 5].map((item) => <button className={seats === item ? "active" : ""} onClick={() => setSeats(item)} type="button" key={item}>{item}+</button>)}</div></fieldset>
          <fieldset><legend>Maximum daily rate</legend><input className="price-range" type="range" min="700" max="5000" step="100" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /><div className="range-values"><span>AED 700</span><strong>AED {maxPrice.toLocaleString()}</strong></div></fieldset>
          <button className="apply-filters" type="button" onClick={() => setFiltersOpen(false)}>Show {results.length} vehicles</button>
        </aside>
        <div className="listing-grid" aria-live="polite">
          {results.length ? results.map((vehicle) => <VehicleListingCard vehicle={vehicle} key={vehicle.slug} />) : <div className="empty-results"><span>0 results</span><h2>No vehicle matches every filter.</h2><p>Adjust your filters or ask our concierge to source the right car for you.</p><button onClick={clear} type="button">Clear filters</button></div>}
        </div>
      </div>
    </section>
  );
}
