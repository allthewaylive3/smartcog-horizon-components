// src/kit/links.ts
// The only addresses a card opens or shows: what a tool answers may hold anything, a script included.
export function isWebAddress(address: string | null | undefined): address is string {
  return typeof address === "string" && URL.canParse(address) && new URL(address).protocol === "https:";
}
