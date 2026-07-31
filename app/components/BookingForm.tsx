"use client";

import { FormEvent, useState } from "react";

export function BookingForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required placeholder="Full name" /></div>
      <div className="field"><label htmlFor="contact">Mobile or WhatsApp</label><input id="contact" name="contact" autoComplete="tel" required placeholder="+971" inputMode="tel" /></div>
      <div className="field"><label htmlFor="pickup">Pick-up date</label><input id="pickup" name="pickup" type="date" required /></div>
      <div className="field"><label htmlFor="return">Return date</label><input id="return" name="return" type="date" required /></div>
      <div className="field field-wide"><label htmlFor="location">Delivery location</label><input id="location" name="location" placeholder="Hotel, residence or airport" /></div>
      <div className="field field-wide"><label htmlFor="note">Anything we should know?</label><textarea id="note" name="note" rows={3} placeholder="Preferred time, colour or occasion" /></div>
      <button className="button button-primary ripple" type="submit">Request availability <span>↗</span></button>
      <p className={`form-note ${sent ? "is-sent" : ""}`} role="status">
        {sent ? "Thank you. A Rovan concierge will contact you shortly." : "No payment is taken. Your concierge will confirm every detail first."}
      </p>
    </form>
  );
}
