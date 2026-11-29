import cli from "../../../content/reference/cli.json";

export interface CliArgument {
  name: string;
  help: string;
  positional: boolean;
  choices: string[] | null;
  repeat: boolean;
  flag: boolean;
}

export interface CliAction {
  name: string;
  help: string;
  arguments: CliArgument[];
}

export interface CliCommand extends CliAction {
  actions: CliAction[];
}

export const CLI = cli as {
  options: CliArgument[];
  exit_codes: { code: number; meaning: string }[];
  commands: CliCommand[];
};

function placeholder(arg: CliArgument): string {
  const value = arg.choices ? arg.choices.join("|") : arg.name.replace(/^-+/, "").toUpperCase();
  return arg.repeat ? `${value}...` : value;
}

export function usage(words: string[], args: CliArgument[]): string {
  const parts = args.map((arg) => {
    if (arg.positional) return `<${placeholder(arg)}>`;
    return arg.flag ? `[${arg.name}]` : `[${arg.name} ${placeholder(arg)}]`;
  });
  return ["bobine", ...words, ...parts].join(" ");
}
