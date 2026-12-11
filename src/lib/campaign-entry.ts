import { removeQueryParam, replaceQueryParam } from "./vantra-model";

export function campaignEntryRedirect(pathname: string, search: string) {
  if (pathname === "/" || pathname === "/verificar") return `/loja${search}`;
  if (pathname === "/bicicleta") return `/produto${replaceQueryParam(removeQueryParam(search, "add"), "id", "ref-20450")}`;
  return null;
}