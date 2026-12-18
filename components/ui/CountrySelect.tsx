"use client";

import { useMemo, useState } from "react";
import { COUNTRIES } from "@/lib/countries";

type CountrySelectProps = {
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export function CountrySelect({ value, error, onChange }: CountrySelectProps) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return COUNTRIES.slice(0, 8);
    }
    return COUNTRIES.filter((country) =>
      country.toLowerCase().includes(needle),
    ).slice(0, 10);
  }, [query]);

  return (
    <div className="relative text-left">
      <label htmlFor="nationality" className="mb-2 block text-sm font-semibold text-white">
        Nationality
      </label>
      <input
        id="nationality"
        name="nationality"
        type="text"
        autoComplete="country-name"
        role="combobox"
        aria-expanded={open}
        aria-controls="nationality-list"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "nationality-error" : undefined}
        value={query}
        placeholder="Search a country"
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          onChange(event.target.value);
          setOpen(true);
        }}
        onBlur={() => {
          window.setTimeout(() => setOpen(false), 120);
        }}
        className={`min-h-12 w-full rounded-2xl border bg-white/8 px-4 text-base text-white placeholder:text-muted/70 ${
          error ? "border-pink" : "border-white/15"
        }`}
      />
      {open ? (
        <ul
          id="nationality-list"
          role="listbox"
          className="absolute z-20 mt-2 max-h-56 w-full overflow-auto rounded-2xl border border-white/15 bg-[#1a0b30] p-2 shadow-2xl"
        >
          {matches.length === 0 ? (
            <li className="px-3 py-2 text-sm text-muted">No matches. Try another spelling.</li>
          ) : (
            matches.map((country) => (
              <li key={country}>
                <button
                  type="button"
                  role="option"
                  aria-selected={value === country}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm text-white hover:bg-white/10"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setQuery(country);
                    onChange(country);
                    setOpen(false);
                  }}
                >
                  {country}
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
      {error ? (
        <p id="nationality-error" className="mt-2 text-sm text-pink">
          {error}
        </p>
      ) : null}
    </div>
  );
}
