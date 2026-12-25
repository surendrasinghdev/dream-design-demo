"use client";

import { useState } from "react";
import { jobTypes } from "@/lib/site";

const field = "mt-1.5 block h-13 w-full border border-[#8a9688] bg-white px-3.5 text-ink";
const label = "block text-base font-medium";

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  return (
    <form className="on-light bg-white p-5 text-ink sm:p-10" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <label className={label}>Name
          <input className={field} name="name" autoComplete="name" required />
        </label>
        <label className={label}>Phone
          <input className={field} name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label className={label}>What do you need done?
          <select className={field} name="job" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {jobTypes.map((j) => <option key={j}>{j}</option>)}
          </select>
        </label>
        <label className={label}>ZIP code
          <input className={field} name="zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" title="Five digits" maxLength={5} required />
        </label>
      </div>
      <button className="btn-leaf mt-7 w-full text-lg" type="submit">Get my quote</button>
      <p role="status" className={sent ? "mt-5 border-l-4 border-leaf bg-mist p-4 font-medium" : ""}>
        {sent && "This is a design concept, so nothing was sent."}
      </p>
    </form>
  );
}
