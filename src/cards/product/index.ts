// src/cards/product/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type ProductWords = { add: string; soldOut: string; was: string };

export const contract = CARD_CONTRACT;
export default defineCard("product", Card, {
  en: { add: "Add to cart", soldOut: "Sold out", was: "Was" },
  he: { add: "הוספה לסל", soldOut: "אזל מהמלאי", was: "היה" },
  es: { add: "Añadir", soldOut: "Agotado", was: "Antes" },
}, ".narrow { max-width: 380px; margin-inline: auto; }");
