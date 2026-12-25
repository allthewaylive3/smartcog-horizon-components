// src/manifest.ts
// Every card with the version it is published as. A file that is published never changes: raise the version with
// every change to a card, and the old address keeps serving the old one.
import type { CardName } from "@smartcog/shared/cardProps";

export const CARDS: Record<CardName, { version: string; title: string }> = {
  product: { version: "1.0.0", title: "One product" },
  "product-list": { version: "1.0.0", title: "Products, brands or categories" },
  cart: { version: "1.0.0", title: "The cart" },
  checkout: { version: "1.0.0", title: "The order before it is placed" },
  confirmation: { version: "1.0.0", title: "The order went through" },
  room: { version: "1.0.0", title: "Hotel rooms" },
  booking: { version: "1.0.0", title: "Chosen rooms and dates" },
  "time-slots": { version: "1.0.0", title: "Free times" },
  appointment: { version: "1.0.0", title: "An appointment" },
  form: { version: "1.0.0", title: "A form" },
  question: { version: "1.0.0", title: "One question at a time" },
  pricing: { version: "1.0.0", title: "Plans and prices" },
  tours: { version: "1.0.0", title: "Concerts and tickets" },
  music: { version: "1.0.0", title: "Songs and albums" },
  people: { version: "1.0.0", title: "People" },
  videos: { version: "1.0.0", title: "Videos and photos" },
  reviews: { version: "1.0.0", title: "Reviews" },
};
