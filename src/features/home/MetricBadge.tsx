import "./badges.css";

export interface MetricBadgeProps {
  label: string;
  value: string;
  href: string;
  title: string;
}

export function MetricBadge({ label, value, href, title }: MetricBadgeProps) {
  return (
    <a className="metric-badge" href={href} title={title}>
      <span className="metric-badge__label">{label}</span>
      <span className="metric-badge__value">{value}</span>
    </a>
  );
}
