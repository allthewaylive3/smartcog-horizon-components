// src/cards/pricing/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type PricingWords = { recommended: string };

export const contract = CARD_CONTRACT;
export default defineCard("pricing", Card, { en: { recommended: "Recommended" }, he: { recommended: "מומלץ" }, es: { recommended: "Recomendado" } }, `
.row > .panel > .body { height: 100%; }
.cost { font-size: 26px; letter-spacing: -0.02em; flex-wrap: wrap; white-space: normal; }
.features { display: flex; flex-direction: column; gap: 8px; font-size: 14px; }
.features li { padding-inline-start: 20px; position: relative; }
.features li::before { content: ""; position: absolute; inset-inline-start: 2px; inset-block-start: 0.35em; width: 10px; height: 5px; border: solid var(--accent-text, #067e35); border-width: 0 0 2px 2px; transform: rotate(-45deg); }
.foot { margin-block-start: auto; }
.note { text-align: center; font-size: 13px; color: var(--stage-ink, var(--muted)); }`);
