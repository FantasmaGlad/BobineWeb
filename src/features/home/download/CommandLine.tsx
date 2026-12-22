import { useRef, useState } from "react";
import type { Locale } from "../../../routing/routes";
import "./command.css";

interface CommandLineProps {
  tool: string;
  command: string;
  locale: Locale;
}

type CopyState = "idle" | "copied" | "selected";

const TEXT = {
  fr: {
    intro: "Ou avec",
    copy: "Copier",
    subject: " la commande",
    copied: "Copié",
    status: {
      idle: "",
      copied: "Commande copiée",
      selected: "Copie refusée, commande sélectionnée",
    },
  },
  en: {
    intro: "Or with",
    copy: "Copy",
    subject: " the command",
    copied: "Copied",
    status: { idle: "", copied: "Command copied", selected: "Copy refused, command selected" },
  },
};

export function CommandLine({ tool, command, locale }: CommandLineProps) {
  const [state, setState] = useState<CopyState>("idle");
  const code = useRef<HTMLElement>(null);
  const text = TEXT[locale];

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setState("copied");
    } catch {
      if (code.current) window.getSelection()?.selectAllChildren(code.current);
      setState("selected");
    }
  }

  return (
    <div className="command">
      <p className="command__intro">{`${text.intro} ${tool}`}</p>
      <div className="command__line">
        <code ref={code}>{command}</code>
        <button type="button" onClick={copy} onBlur={() => setState("idle")}>
          {state === "copied" ? (
            text.copied
          ) : (
            <>
              {text.copy}
              <span className="visually-hidden">{text.subject}</span>
            </>
          )}
        </button>
      </div>
      <span className="visually-hidden" aria-live="polite">
        {text.status[state]}
      </span>
    </div>
  );
}
