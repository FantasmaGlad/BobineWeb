import { anchor } from "../anchor";
import { CommandBlock } from "./CommandBlock";
import type { CliCommand } from "./schema";

export function CommandSection({ command, empty }: { command: CliCommand; empty: string }) {
  return (
    <section id={anchor("cmd", command.name)}>
      <h2>
        <code>{`bobine ${command.name}`}</code>
      </h2>
      {command.help ? <p className="muted">{command.help}</p> : null}
      {command.actions.length === 0 ? (
        <CommandBlock words={[command.name]} entry={command} empty={empty} />
      ) : (
        command.actions.map((action) => (
          <CommandBlock
            key={action.name}
            words={[command.name, action.name]}
            entry={action}
            empty={empty}
          />
        ))
      )}
    </section>
  );
}
