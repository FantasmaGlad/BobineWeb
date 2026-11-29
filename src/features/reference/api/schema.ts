import api from "../../../content/reference/api.json";

export interface ApiField {
  name: string;
  type: string;
  required: boolean;
  choices: string[] | null;
}

export interface ApiRoute {
  method: string;
  path: string;
  summary: string;
  path_parameters: ApiField[];
  query: ApiField[];
  body: { format: string; fields: ApiField[] } | null;
}

export interface ApiGroup {
  name: string;
  routes: ApiRoute[];
}

export const API = api as {
  errors: { codes: Record<string, string> };
  groups: ApiGroup[];
};
