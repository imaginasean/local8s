type Row = { label: string; value: string };

type Props = {
  rows: Row[];
};

export function MetricList({ rows }: Props) {
  if (rows.length === 0) return null;
  return (
    <ul className="metric-list">
      {rows.map((r) => (
        <li key={r.label} className="metric-list__row">
          <span className="metric-list__label">{r.label}</span>
          <span className="metric-list__value">{r.value}</span>
        </li>
      ))}
    </ul>
  );
}
