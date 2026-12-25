// src/cards/form/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type FormWords = { optional: string; choose: string; needed: string; wrong: string; failed: string; send: string; safe: string; sent: string; sentAbout: string };

export const contract = CARD_CONTRACT;
export default defineCard("form", Card, {
  en: { optional: "(optional)", choose: "Choose one", needed: "This one is needed.", wrong: "This doesn't look right.", failed: "It wasn't sent. Try again in a moment.", send: "Send", safe: "Your answers are encrypted. The assistant doesn't read them.", sent: "Thank you, it's in", sentAbout: "Your details arrived safely." },
  he: { optional: "(לא חובה)", choose: "יש לבחור", needed: "חובה למלא את השדה הזה.", wrong: "משהו כאן לא נראה נכון.", failed: "הטופס לא נשלח. אפשר לנסות שוב בעוד רגע.", send: "שליחה", safe: "התשובות מוצפנות, ושום מודל לא קורא אותן.", sent: "תודה, קיבלנו", sentAbout: "הפרטים הגיעו בבטחה." },
  es: { optional: "(opcional)", choose: "Elige una", needed: "Este dato es necesario.", wrong: "Esto no parece correcto.", failed: "No se ha enviado. Inténtalo en un momento.", send: "Enviar", safe: "Tus respuestas van cifradas. El asistente no las lee.", sent: "Gracias, recibido", sentAbout: "Tus datos han llegado bien." },
}, `
.narrow { max-width: 420px; margin-inline: auto; }
.field small { font-weight: 400; color: var(--faint); margin-inline-start: 6px; }
.yes { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; }
.yes input { width: 20px; height: 20px; flex: none; accent-color: var(--action); }
.wrong { margin-block-start: -8px; }`);
