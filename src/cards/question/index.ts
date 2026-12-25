// src/cards/question/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type QuestionWords = { step: string; paused: string; next: string; done: string };

export const contract = CARD_CONTRACT;
export default defineCard("question", Card, {
  en: { step: "{step} of {total}", paused: "Paused. Answer to go on.", next: "Next", done: "Your answers" },
  he: { step: "{step} מתוך {total}", paused: "בהפסקה. אפשר לענות ולהמשיך.", next: "הבא", done: "התשובות שלך" },
  es: { step: "{step} de {total}", paused: "En pausa. Responde para seguir.", next: "Siguiente", done: "Tus respuestas" },
}, `
.narrow { max-width: 420px; margin-inline: auto; }
.way { height: 4px; border-radius: 4px; background: var(--sunk); overflow: hidden; }
.way i { display: block; height: 100%; min-width: 4px; border-radius: 4px; background: var(--action); transition: width 400ms var(--ease); }
.choices { display: flex; flex-direction: column; gap: 8px; }
.choice { min-height: 48px; padding: 10px 18px; border: 1px solid var(--rule-strong); border-radius: 14px; background: none; font-size: 15px; font-weight: 500; text-align: start; cursor: pointer; }
.choice:hover, .choice[aria-pressed="true"] { border-color: var(--ink); background: var(--sunk); }
.choice:focus-visible { outline: none; box-shadow: var(--focus); }
.own { display: flex; gap: 8px; }
.facts dt { flex: 0 1 60%; text-wrap: pretty; }`);
