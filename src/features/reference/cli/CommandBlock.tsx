import { ArgumentList } from "./ArgumentList";
import { type CliAction, usage } from "./schema";

interface CommandBlockProps {
  words: string[];
  entry: CliAction;
  empty: string;
}

export function CommandBlock({ words, entry, empty }: CommandBlockProps) {
  return (
    <article className="ref-card">
      <h3>
        <code>{usage(words, entry.arguments)}</code>
      </h3>
      {entry.help ? <p className="muted">{entry.help}</p> : null}
      <ArgumentList args={entry.arguments} empty={empty} />
    </article>
  );
}
