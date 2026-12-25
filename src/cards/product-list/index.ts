// src/cards/product-list/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type ProductListWords = { add: string; choose: string; soldOut: string; was: string; none: string; more: string; brands: string; categories: string };

export const contract = CARD_CONTRACT;
export default defineCard("product-list", Card, {
  en: { add: "Add", choose: "Choose", soldOut: "Sold out", was: "Was", none: "Nothing matches that.", more: "{count} more. Ask for what you're after.", brands: "Brands", categories: "Categories" },
  he: { add: "הוספה", choose: "בחירה", soldOut: "אזל", was: "היה", none: "לא נמצאו מוצרים מתאימים.", more: "ויש עוד {count}. ספרו לי מה אתם מחפשים.", brands: "מותגים", categories: "קטגוריות" },
  es: { add: "Añadir", choose: "Elegir", soldOut: "Agotado", was: "Antes", none: "No hay nada así.", more: "Hay {count} más. Dime qué buscas.", brands: "Marcas", categories: "Categorías" },
}, `
.under { padding-block-start: 12px; }
.row > .panel > .body { height: 100%; }
.foot { margin-block-start: auto; flex-wrap: wrap; }
.shelves { max-width: 460px; margin-inline: auto; }
.more { text-align: center; font-size: 13px; color: var(--stage-ink, var(--muted)); }`);
