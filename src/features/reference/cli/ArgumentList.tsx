import type { CliArgument } from "./schema";

export function ArgumentList({ args, empty }: { args: CliArgument[]; empty: string }) {
  if (args.length === 0) return <p className="muted">{empty}</p>;
  return (
    <dl className="ref-list">
      {args.map((arg) => (
        <div key={arg.name}>
          <dt>
            <code>{arg.name}</code>
          </dt>
          <dd>
            {arg.help}
            {arg.choices ? ` (${arg.choices.join(", ")})` : ""}
          </dd>
        </div>
      ))}
    </dl>
  );
}
