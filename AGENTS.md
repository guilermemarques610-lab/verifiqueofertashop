<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Migration architecture

- Vantra uses one provider-independent outbox triggered by persisted charge/payment states; browser linking always uses the exact provider charge ID, and only provider-verified payment can enqueue a paid sale.
- Resolve the buyer country through `buyerCountry` (edge header, edge request data, then the browser-resolved country): the host can strip the edge header, and an unknown country blocks every sales event.
- Advertising permission is recorded with each order and checked again before every delivery; withdrawal requires that order's private tracking capability and never replays previously blocked events.
- Preserve raw campaign query strings across funnel navigation; change only application-owned query fields without reserializing advertising parameters.
- Campaign entry aliases redirect in request middleware before Router parsing, because parsing normalizes duplicate parameters and encoded query bytes.
- Keep the sale description in a dedicated shared constant used by all description-capable payment adapters; do not couple it to item names or customer identity.
- Keep the target TanStack runtime bootstrap and generated Cloud clients when importing source so authentication and deployment bindings remain valid.
- Preserve source storefront, cart, checkout, admin and public callback routes; fix incompatibilities in place instead of replacing the application with simplified screens.
- Keep migration capability status in the migration ledger so inaccessible media, missing records and unverified providers are never reported as complete.
- Large screens are split into a model hook, a thin view and numbered part components under `src/components/checkout/` and `src/components/store/product-detail/`; the route or page file only wires them, which keeps every file under the lint size limit without changing markup.
- Read provider, storage and message payloads through `src/lib/payment-response.ts` helpers or tolerant Zod schemas (`.catch`/`safeParse`), never strict parses: real provider data varies and a rejected payload must not block a payment or a page.
- Disable the active payment provider by passing an empty provider name to `select_payment_provider`; the function treats it as none, so no null cast is needed.
- The store name comes from `OFFICIAL_STORE_NAME` in `src/data/store-name.ts` for product data; imported rows never override it, so a cloned listing cannot show its source shop.
