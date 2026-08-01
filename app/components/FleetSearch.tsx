"use client";

import { useState } from "react";
import { brands, carTypes } from "../data/fleet";

export function FleetSearch() {
  const [brand, setBrand] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const [seats, setSeats] = useState("");

  function submit() {
    const query = new URLSearchParams();
    if (brand) query.set("brand", brand);
    if (type) query.set("type", type);
    if (budget) query.set("budget", budget);
    if (seats) query.set("seats", seats);
    window.location.href = `/fleet${query.size ? `?${query}` : ""}`;
  }

  return <section className="home-search shell" aria-labelledby="find-car-title"><div className="home-search-heading"><p className="eyebrow">Available now</p><h2 id="find-car-title">Find your perfect car.</h2></div><div className="home-search-fields"><label><span>Brand</span><select aria-label="Brand" value={brand} onChange={(event) => setBrand(event.target.value)}><option value="">All brands</option>{brands.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}</select></label><label><span>Category</span><select aria-label="Category" value={type} onChange={(event) => setType(event.target.value)}><option value="">All categories</option>{carTypes.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}</select></label><label><span>Daily budget</span><select aria-label="Daily budget" value={budget} onChange={(event) => setBudget(event.target.value)}><option value="">Any budget</option><option value="1000">Up to AED 1,000</option><option value="1500">Up to AED 1,500</option><option value="2500">Up to AED 2,500</option><option value="5000">Up to AED 5,000</option></select></label><label><span>Seats</span><select aria-label="Seats" value={seats} onChange={(event) => setSeats(event.target.value)}><option value="">Any</option><option value="2">2+</option><option value="4">4+</option><option value="5">5+</option><option value="6">6</option></select></label><button onClick={submit} type="button">Search the fleet <span>→</span></button></div></section>;
}
