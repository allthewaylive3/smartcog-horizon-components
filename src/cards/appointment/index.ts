// src/cards/appointment/index.ts
import { CARD_CONTRACT } from "@smartcog/shared/cardContract";
import type { CardProps } from "@smartcog/shared/cardProps";
import { defineCard } from "../../kit/defineCard.svelte";
import Card from "./Card.svelte";

export type AppointmentWords = {
  titles: Record<CardProps<"appointment">["status"], string>;
  what: string; day: string; time: string; name: string; email: string; join: string; move: string; cancel: string; find: string;
};

export const contract = CARD_CONTRACT;
export default defineCard("appointment", Card, {
  en: {
    titles: { booked: "You're booked", moved: "Moved to a new time", updated: "Your details are changed", cancelled: "Cancelled", none: "Nothing is booked yet", failed: "That didn't go through" },
    what: "What", day: "Day", time: "Time", name: "Name", email: "Email", join: "Open the meeting", move: "Change the time", cancel: "Cancel it", find: "See the free times",
  },
  he: {
    titles: { booked: "הפגישה נקבעה", moved: "הפגישה עברה למועד חדש", updated: "הפרטים עודכנו", cancelled: "הפגישה בוטלה", none: "עדיין לא נקבעה פגישה", failed: "זה לא הצליח" },
    what: "פגישה", day: "יום", time: "שעה", name: "שם", email: "דואר אלקטרוני", join: "פתיחת הפגישה", move: "שינוי מועד", cancel: "ביטול", find: "לשעות הפנויות",
  },
  es: {
    titles: { booked: "Cita reservada", moved: "Cita cambiada", updated: "Datos cambiados", cancelled: "Cita cancelada", none: "Aún no hay cita", failed: "No se ha podido" },
    what: "Cita", day: "Día", time: "Hora", name: "Nombre", email: "Correo", join: "Abrir la reunión", move: "Cambiar la hora", cancel: "Cancelar", find: "Ver horas libres",
  },
}, ".narrow { max-width: 380px; margin-inline: auto; } .past { opacity: 0.6; }");
