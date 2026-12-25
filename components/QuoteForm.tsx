"use client";

import { useState } from "react";
import { jobTypes, site } from "@/lib/site";

const field = "mt-1 block h-12 w-full rounded-control border border-muted bg-white px-3 text-ink";
const label = "block text-base font-medium";

export function QuoteForm({ id }: { id: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form id={id} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="grid gap-4 sm:grid-cols-2">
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
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button className="btn-primary w-full cursor-pointer sm:w-auto" type="submit">Get my quote</button>
        <p>or call <a className="font-semibold whitespace-nowrap text-green underline underline-offset-4" href={site.tel}>{site.phone}</a></p>
      </div>
      <p role="status" className={sent ? "mt-4 rounded-control border border-green/30 bg-white p-3 font-medium text-green" : ""}>
        {sent && "This is a design concept, so nothing was sent."}
      </p>
    </form>
  );
}
