const APP_KEYS = new Set(["id", "add", "trail", "origem"]);
function queryKey(field: string) {
  try { return decodeURIComponent((field.split("=")[0] ?? "").replace(/\+/g, " ")); }
  catch { return field.split("=")[0] ?? ""; }
}
/** Keep the raw campaign query, including duplicate and unknown parameters, on storefront links. */
export function campaignLinkSearch(current: string, target: string) {
  const from = current.replace(/^\?/, "").split("&").filter(Boolean);
  const to = target.replace(/^\?/, "").split("&").filter(Boolean);
  const currentKeys = new Set(from.map(queryKey));
  const fields = [
    ...from.filter(field => !APP_KEYS.has(queryKey(field))),
    ...to.filter(field => APP_KEYS.has(queryKey(field)) || !currentKeys.has(queryKey(field))),
  ];
  return fields.length ? `?${fields.join("&")}` : "";
}