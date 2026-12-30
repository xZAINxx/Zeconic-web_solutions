const numbers = [
  {
    value: "40+",
    label: "Websites launched",
    icon: "M3 5h18v14H3z M3 9h18 M6 7h.1 M9 7h.1",
  },
  {
    value: "<2 weeks",
    label: "Average launch time",
    icon: "M13 2 3 14h8l-1 8 11-13h-9z",
  },
  {
    value: "100%",
    label: "US-built",
    icon: "M5 22V3m0 1c5-5 9 5 15 0v10c-6 5-10-5-15 0",
  },
  {
    value: "24/7",
    label: "AI responses",
    icon: "M18 4H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h2v4l5-4h5a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Z M8 11h.1 M12 11h.1 M16 11h.1",
  },
];

export function TrustStrip() {
  return (
    <dl className="stats-strip">
      {numbers.map(({ value, label, icon }) => (
        <div key={label}>
          <dt>
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icon} />
            </svg>
            {label}
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
