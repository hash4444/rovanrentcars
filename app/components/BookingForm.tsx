"use client";

import { FormEvent, useState } from "react";

type BookingFormProps = { vehicle?: string };

export function BookingForm({ vehicle = "Luxury car in Dubai" }: BookingFormProps) {
  const [pickup, setPickup] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const message = [
      `Hello Rovan, I'd like to request availability for ${vehicle}.`,
      `Name: ${details.get("name")}`,
      `Contact: ${details.get("contact")}`,
      `Dates: ${details.get("pickup")} to ${details.get("return")}`,
      `Delivery: ${details.get("location") || "To be confirmed"}`,
      details.get("note") ? `Notes: ${details.get("note")}` : "",
    ].filter(Boolean).join("\n");
    window.location.href = `https://wa.me/971559215217?text=${encodeURIComponent(message)}`;
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required placeholder="Full name" /></div>
      <div className="field"><label htmlFor="contact">Mobile or WhatsApp</label><input id="contact" name="contact" autoComplete="tel" required placeholder="+971" inputMode="tel" /></div>
      <div className="field"><label htmlFor="pickup">Pick-up date</label><input id="pickup" name="pickup" type="date" min={today} value={pickup} onChange={(event) => setPickup(event.target.value)} required /></div>
      <div className="field"><label htmlFor="return">Return date</label><input id="return" name="return" type="date" min={pickup || today} required /></div>
      <div className="field field-wide"><label htmlFor="location">Delivery location</label><input id="location" name="location" placeholder="Hotel, residence or airport" /></div>
      <div className="field field-wide"><label htmlFor="note">Anything we should know?</label><textarea id="note" name="note" rows={3} placeholder="Preferred time, colour or occasion" /></div>
      <button className="button button-primary ripple" type="submit">Request on WhatsApp <span>↗</span></button>
      <p className="form-note" id="booking-note">No payment is taken. Your details open in WhatsApp so a Rovan concierge can confirm every detail personally.</p>
    </form>
  );
}
