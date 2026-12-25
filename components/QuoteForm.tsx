"use client";

import { useState } from "react";
import { jobTypes } from "@/lib/services";
import { Icon } from "./Icon";

const field = "block h-13 w-full rounded-lg border border-[#8a9688] bg-white px-4 text-ink";
const label = "block text-base font-medium";

export function QuoteForm({ job = "" }: { job?: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form className="on-light self-start rounded-2xl bg-white p-5 text-ink sm:p-10" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <label className={label}>Name
          <input className={`${field} mt-1.5`} name="name" autoComplete="name" required />
        </label>
        <label className={label}>Phone
          <input className={`${field} mt-1.5`} name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label className={label}>What do you need done?
          {/* Own chevron, set in from the edge: the browser's default arrow sticks to the border. */}
          <span className="relative mt-1.5 block">
            <select className={`${field} cursor-pointer appearance-none pr-12 text-ellipsis`} name="job" required defaultValue={job}>
              <option value="" disabled>Choose one</option>
              {jobTypes.map((j) => <option key={j}>{j}</option>)}
            </select>
            <Icon name="down" className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-leaf-dark" />
          </span>
        </label>
        <label className={label}>ZIP code
          <input className={`${field} mt-1.5`} name="zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" title="Five digits" maxLength={5} required />
        </label>
      </div>
      <button className="btn-leaf mt-6 w-full text-lg" type="submit">Get my quote</button>
      <p role="status" className={sent ? "mt-5 rounded-lg border-l-4 border-leaf bg-mist p-4 font-medium" : ""}>
        {sent && "This is a design concept, so nothing was sent."}
      </p>
    </form>
  );
}
