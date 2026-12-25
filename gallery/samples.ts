// gallery/samples.ts
// Invented answers for every card, in English and Hebrew. The gallery shows them and the tests check them: each
// must be what cardProps.ts says its card is given.
import type { CardName, CardProps, CartView, ProductView } from "@smartcog/shared/cardProps";

type Samples = { [Name in CardName]: { about: string; props: CardProps<Name> }[] };

// A picture drawn here, so the gallery needs nobody's server. A card shows only https pictures, so the gallery and
// the tests answer this address themselves
const picture = (name: string): string => `https://pictures.example/${name}.svg`;

const product = (id: string, name: string, more: Partial<ProductView> = {}): ProductView => ({
  id, name, description: "", price: "$225.00", originalPrice: null, imageUrl: picture(id), isAvailable: true, brand: "", category: "", details: [], options: [], ...more,
});

const cart = (more: Partial<CartView> = {}): CartView => ({
  lines: [
    { id: "drop2", productId: "drop2", kind: "product", name: "AirDops Drop 2", description: "", imageUrl: picture("drop2"), options: {}, quantity: 2, price: "$225.00", total: "$450.00", checkIn: null, checkOut: null, nights: null },
    { id: "shirt:xl", productId: "shirt", kind: "product", name: "Tour shirt", description: "", imageUrl: picture("shirt"), options: { Size: "Extra large" }, quantity: 1, price: "$28.00", total: "$28.00", checkIn: null, checkOut: null, nights: null },
  ],
  itemCount: 3, currency: "USD", subtotal: "$478.00", discount: null, shipping: "$5.00", tax: null, total: "$483.00", ...more,
});
const stay = (isDated: boolean): CartView => ({
  lines: [{
    id: "sea", productId: "sea", kind: "room", name: "Superior room with a view", description: "", imageUrl: picture("sea"), options: {}, quantity: 1, price: "₪896.00", total: isDated ? "₪2,688.00" : "₪0.00",
    checkIn: isDated ? "2030-03-14" : null, checkOut: isDated ? "2030-03-17" : null, nights: isDated ? 3 : null,
  }],
  itemCount: 1, currency: "ILS", subtotal: "₪2,688.00", discount: null, shipping: null, tax: null, total: "₪2,688.00",
});

const SIZES = { id: "size", label: "Size", isRequired: true, choices: [{ value: "m", label: "Medium", extra: null, isDefault: false }, { value: "l", label: "Large", extra: null, isDefault: true }, { value: "xl", label: "Extra large", extra: "+$3.00", isDefault: false }] };
const song = { id: "home", title: "Home", length: "3:42", audioUrl: "https://pictures.example/home.mp3", links: { spotify: "https://open.spotify.com/track/1", apple_music: "https://music.apple.com/1" } };
const album = (id: string, name: string) => ({ id, name, artist: "The Lanterns", year: "2025", coverUrl: picture(id), songs: [song, { ...song, id: "slow", title: "Slow river", length: "4:10", audioUrl: null }] });
const event = (id: string, date: string, venue: string, place: string, more: Partial<CardProps<"tours">["events"][number]> = {}) => ({
  id, name: "Winter tour", date, time: "8:00 PM", venue, place, description: "", status: "available" as const, ticketId: `ticket-${id}`, ticketOption: "ticket_type", priceFrom: "$45.00",
  tickets: [{ value: "ga", label: "Standing", price: "$45.00" }, { value: "seat", label: "Seat", price: "$75.00" }], ...more,
});
const person = (id: string, name: string, role: string) => ({ id, name, role, bio: "Writes the songs, and plays whatever is in the room.", imageUrl: picture(id), facts: [{ label: "Plays", value: "Guitar, bass" }], links: { instagram: "https://instagram.com/lanterns" } });
const video = (id: string, title: string) => ({ id, title, thumbnailUrl: picture(id), embedUrl: `https://www.youtube-nocookie.com/embed/${id}`, about: "12.4K views, 2025" });
const appointment = { title: "Strategy call", start: "2030-01-15T08:30:00.000Z", timeZone: "Asia/Jerusalem", meetingUrl: "https://meet.example/abc", name: "Dana Levi", email: "dana@example.com" };
const starts = (day: string, hours: number[]): string[] => hours.map((hour) => `${day}T${String(hour).padStart(2, "0")}:00:00.000Z`);
const review = (id: string, stars: number, title: string, words: string, reply: string | null = null) => ({ id, author: "M. Cohen", date: "2025-11-02", stars, title, words, reply });

export const ENGLISH: Samples = {
  product: [
    { about: "With choices", props: { product: product("shirt", "Tour shirt", { description: "Heavy cotton, printed by hand.", price: "$28.00", originalPrice: "$34.00", brand: "The Lanterns", details: [{ label: "Made of", value: "100% cotton" }], options: [SIZES] }) } },
    { about: "Sold out", props: { product: product("drop2", "AirDops Drop 2", { description: "Made for all-day comfort.", isAvailable: false }) } },
  ],
  "product-list": [
    { about: "Two side by side", props: { total: 2, products: [product("drop2", "AirDops Drop 2", { description: "All-day comfort", originalPrice: "$305.00" }), product("max", "AirDops Pro Max", { description: "The longest battery", price: "$315.00", originalPrice: "$350.00" })] } },
    { about: "More than fit", props: { total: 26, products: [product("drop2", "AirDops Drop 2", { description: "All-day comfort" }), product("shirt", "Tour shirt", { price: "$28.00", options: [SIZES] }), product("max", "AirDops Pro Max", { description: "The longest battery", isAvailable: false }), product("case", "Travel case", { price: "$19.00", description: "Fits every model" })] } },
    { about: "Shelves", props: { total: 0, products: [], shelves: [{ kind: "category", name: "Fillers", count: 7 }, { kind: "category", name: "Skin care", count: 4 }, { kind: "category", name: "Threads", count: 2 }] } },
  ],
  cart: [{ about: "Three things", props: { cart: cart() } }, { about: "Empty", props: { cart: cart({ lines: [], itemCount: 0, total: "$0.00" }) } }],
  checkout: [{ about: "An order", props: { cart: cart() } }, { about: "A booking", props: { cart: stay(true) } }],
  confirmation: [{ about: "A receipt", props: { orderNumber: "AD-7K2M9Q", receiptUrl: "https://client.smartcogai.com/receipts/1", total: "$483.00", lines: [{ name: "AirDops Drop 2", quantity: 2, total: "$450.00" }, { name: "Tour shirt", quantity: 1, total: "$28.00" }] } }],
  room: [{ about: "Three rooms", props: { rooms: [
    product("sea", "Superior room with a view", { price: "$249.00", description: "Wake up to the Mediterranean.", details: [{ label: "Size", value: "32 m²" }, { label: "Sleeps", value: "2 adults" }] }),
    product("garden", "Garden room", { price: "$189.00", description: "Quiet, with a door to the garden.", details: [{ label: "Size", value: "24 m²" }, { label: "Sleeps", value: "2 adults" }] }),
    product("suite", "Family suite", { price: "$329.00", description: "Two rooms and a balcony.", details: [{ label: "Size", value: "48 m²" }, { label: "Sleeps", value: "4" }] }),
  ] } }],
  booking: [{ about: "Dates chosen", props: { cart: stay(true) } }, { about: "No dates yet", props: { cart: stay(false) } }],
  "time-slots": [{ about: "Three days", props: { title: "Strategy call", durationMinutes: 30, current: null, days: [{ date: "2030-01-15", starts: starts("2030-01-15", [7, 8, 9, 11, 12, 13]) }, { date: "2030-01-16", starts: starts("2030-01-16", [9, 10]) }, { date: "2030-01-17", starts: starts("2030-01-17", [8, 14]) }] } }],
  appointment: [{ about: "Booked", props: { status: "booked", appointment } }, { about: "Cancelled", props: { status: "cancelled", appointment } }],
  form: [
    { about: "Name and email", props: { title: "Almost there", description: "Who is the call for?", form: { action: "BOOK_APPOINTMENT", submitLabel: "Book it", values: { name: "Dana Levi" }, fields: [
      { name: "name", label: "Full name", kind: "text", isRequired: true }, { name: "email", label: "Email", kind: "email", isRequired: true }, { name: "notes", label: "What is it about?", kind: "long", isRequired: false },
    ] } } },
    { about: "Personal, encrypted", props: { title: "Get in touch", description: "We answer within 24 hours.", form: { values: {}, fields: [
      { name: "name", label: "Name", kind: "text", isRequired: true }, { name: "phone", label: "Phone", kind: "phone", isRequired: false },
      { name: "topic", label: "About", kind: "choice", isRequired: true, choices: [{ value: "sales", label: "Sales" }, { value: "support", label: "Support" }] },
      { name: "agree", label: "You may write to me about this", kind: "yes", isRequired: true },
    ] } } },
  ],
  question: [
    { about: "Choices", props: { question: { id: "job", text: "Did you change jobs this year?", choices: ["Yes", "No"] }, step: 2, total: 9, isPaused: false, answers: [] } },
    { about: "Own words, paused", props: { question: { id: "city", text: "Where do you live?", choices: [] }, step: 5, total: 9, isPaused: true, answers: [] } },
    { about: "Done", props: { question: null, step: 9, total: 9, isPaused: false, answers: [{ id: "job", question: "Did you change jobs this year?", answer: "Yes" }, { id: "city", question: "Where do you live?", answer: "Haifa" }] } },
  ],
  pricing: [{ about: "Three plans", props: { note: "Revisions until you are happy.", buttonLabel: "Choose", plans: [
    { id: "preset", name: "Preset", price: "$149", unit: "a month", description: "For a common use. Live in 3 days.", features: ["Ready conversations", "Standard cards", "Hosting"], isRecommended: false },
    { id: "custom", name: "Custom", price: "$299", unit: "a month", description: "For your own way of working.", features: ["Your own conversations", "Your own cards", "Your systems connected", "A monthly call"], isRecommended: true },
    { id: "enterprise", name: "Enterprise", price: "Talk to us", unit: "", description: "For many sites or strict rules.", features: ["Volume discounts", "A dedicated manager"], isRecommended: false },
  ] } }],
  tours: [
    { about: "Dates", props: { events: [event("1", "2030-03-15", "The Old Port", "Tel Aviv"), event("2", "2030-03-18", "Wohl Theatre", "Jerusalem", { status: "few_left" }), event("3", "2030-04-02", "The Barn", "Haifa", { status: "sold_out" })] } },
    { about: "Tickets", props: { events: [event("1", "2030-03-15", "The Old Port", "Tel Aviv", { description: "Doors open at seven." })] } },
  ],
  music: [
    { about: "A song", props: { albums: [], playing: { ...song, album: "Home", artist: "The Lanterns", coverUrl: picture("a1") } } },
    { about: "Albums", props: { playing: null, albums: [album("a1", "Home"), album("a2", "Slow river")] } },
    { about: "One album", props: { playing: null, albums: [album("a1", "Home")] } },
  ],
  people: [
    { about: "A band", props: { people: [person("p1", "Tonin Vega", "Guitar and production"), person("p2", "Brian Stone", "Drums"), person("p3", "Shelby Reed", "Vocals")] } },
    { about: "One of them", props: { people: [person("p1", "Tonin Vega", "Guitar and production")] } },
  ],
  videos: [
    { about: "Videos", props: { photos: [], videos: [video("v1", "Home (live at the port)"), video("v2", "Slow river"), video("v3", "In the studio")] } },
    { about: "One video", props: { photos: [], videos: [video("v1", "Home (live at the port)")] } },
    { about: "Photos", props: { videos: [], photos: ["a1", "a2", "p1", "p2", "p3", "sea"].map((id) => ({ url: picture(id), alt: `Photo ${id}` })) } },
  ],
  reviews: [{ about: "A shop", props: {
    name: "Forever Bright", score: 4.8, scoreLabel: "Excellent", total: 1240, url: "https://www.trustpilot.com/review/example.com", summary: "People praise the fast delivery and the kind support.", spread: [1100, 90, 20, 10, 20],
    reviews: [review("1", 5, "Quick and kind", "It came the next day, and they called to check that everything was fine."), review("2", 4, "Good, box was dented", "The product is great. The box had a dent.", "Thank you. We changed the packing since.")],
  } }],
};

// The same cards as a Hebrew client's visitor meets them.
export const HEBREW: Partial<Samples> = {
  "product-list": [{ about: "שניים", props: { total: 2, products: [product("drop2", "AirDops Drop 2", { description: "נוחות לכל היום", price: "₪799.00" }), product("max", "AirDops Pro Max", { description: "הסוללה הכי חזקה", price: "₪1,099.00", originalPrice: "₪1,299.00" })] } }],
  cart: [{ about: "סל", props: { cart: cart({ total: "₪1,717.00", subtotal: "₪1,700.00", shipping: "₪17.00" }) } }],
  room: [{ about: "חדרים", props: { rooms: [
    product("sea", "חדר סופריור עם נוף", { price: "₪896.00", description: "להתעורר מול הים התיכון.", details: [{ label: "גודל", value: '32 מ"ר' }, { label: "מתאים ל", value: "2 מבוגרים" }] }),
    product("garden", "חדר גן", { price: "₪690.00", description: "שקט, עם יציאה לגינה.", details: [{ label: "גודל", value: '24 מ"ר' }, { label: "מתאים ל", value: "2 מבוגרים" }] }),
  ] } }],
  booking: [{ about: "הזמנה", props: { cart: { ...stay(true), lines: [{ ...stay(true).lines[0]!, name: "חדר סופריור עם נוף" }] } } }],
  "time-slots": [{ about: "מועדים", props: { title: "שיחת ייעוץ", durationMinutes: 30, current: null, days: [{ date: "2030-01-15", starts: starts("2030-01-15", [7, 8, 9, 11]) }, { date: "2030-01-16", starts: starts("2030-01-16", [9, 10]) }] } }],
  appointment: [{ about: "נקבעה", props: { status: "booked", appointment: { ...appointment, title: "שיחת ייעוץ", name: "דנה לוי" } } }],
  form: [{ about: "פרטים", props: { title: "פרטים אישיים", description: "כדי שנוכל להמשיך.", form: { values: {}, fields: [{ name: "firstName", label: "שם פרטי", kind: "text", isRequired: true }, { name: "email", label: "דואר אלקטרוני", kind: "email", isRequired: true }, { name: "callbackTime", label: "מתי נוח שנחזור אליך?", kind: "choice", isRequired: false, choices: ["בוקר", "צהריים", "ערב"].map((value) => ({ value, label: value })) }] } } }],
  question: [{ about: "שאלה", props: { question: { id: "job", text: "האם החלפת מקום עבודה השנה?", choices: ["כן", "לא"] }, step: 2, total: 9, isPaused: false, answers: [] } }],
};
