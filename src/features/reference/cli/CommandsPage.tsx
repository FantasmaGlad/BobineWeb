import type { Locale } from "../../../routing/routes";
import { anchor } from "../anchor";
import { ArgumentList } from "./ArgumentList";
import { CommandSection } from "./CommandSection";
import { CLI } from "./schema";
import "../reference.css";

export function CommandsPage({ locale }: { locale: Locale }) {
  const isEn = locale === "en";
  const empty = isEn ? "No arguments." : "Aucun argument.";
  return (
    <div className="wrap page">
      <h1>{isEn ? "The bobine command" : "Commande bobine"}</h1>
      <p className="lead">
        {isEn
          ? "Commands, arguments and exit codes exported from bobine --help (help strings in French). Pass --json for machine output."
          : "Commandes, arguments et codes de sortie exportés depuis bobine --help. Ajouter --json pour une sortie structurée."}
      </p>
      <h2>{isEn ? "Common options" : "Options communes"}</h2>
      <ArgumentList args={CLI.options} empty={empty} />
      <h2>{isEn ? "Exit codes" : "Codes de sortie"}</h2>
      <dl className="ref-list">
        {CLI.exit_codes.map((exit) => (
          <div key={exit.code}>
            <dt>
              <code>{exit.code}</code>
            </dt>
            <dd>{exit.meaning}</dd>
          </div>
        ))}
      </dl>
      <h2>{isEn ? "Commands" : "Commandes"}</h2>
      <nav className="ref-index" aria-label={isEn ? "Command index" : "Index des commandes"}>
        {CLI.commands.map((cmd) => (
          <a key={cmd.name} href={`#${anchor("cmd", cmd.name)}`}>
            {cmd.name}
          </a>
        ))}
      </nav>
      {CLI.commands.map((cmd) => (
        <CommandSection key={cmd.name} command={cmd} empty={empty} />
      ))}
    </div>
  );
}
