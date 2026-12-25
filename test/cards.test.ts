// test/cards.test.ts
// The built cards in a real browser: each draws every sample in both directions, on a narrow phone too; what a
// tap sends is what the platform's own actions take; and nothing a tool answers can run or lead anywhere bad.
import { readFileSync } from "node:fs";
import type { Server } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { SVELTE_VERSION } from "@smartcog/shared/cardContract";
import { cardManifestSchema } from "@smartcog/shared/cardManifest";
import { CARD_NAMES, CARD_PROPS } from "@smartcog/shared/cardProps";
import type { CardName } from "@smartcog/shared/cardProps";
import { constructZodSchema } from "@smartcog/shared/constructZodSchema";
import migrations from "@smartcog/shared/testing/migrations.json";
import { chromium } from "playwright";
import type { Browser, Locator, Page } from "playwright";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { ENGLISH, HEBREW } from "../gallery/samples";
import { serveFiles } from "../scripts/serveFiles.mjs";
import { CARDS } from "../src/manifest";

const PORT = 4311;
const SITE = `http://localhost:${PORT}`;
// The page itself loads a card: an import() written here would be Vitest's
const BLANK = "<!doctype html><body style='margin:0'><script>window.loadCard = (address) => import(address)</script>";
type Sent = { type: string; payload: Record<string, unknown> };

let server: Server;
let browser: Browser;
let page: Page;
let mistakes: string[];

beforeAll(async () => {
  server = (await serveFiles(PORT)) as Server;
  // The browser Playwright brings, or another one this computer has
  const executablePath = process.env.CHROMIUM_PATH;
  browser = await chromium.launch(executablePath === undefined ? {} : { executablePath });
});
afterAll(async () => {
  await browser.close();
  server.close();
});

beforeEach(async () => {
  page = await browser.newPage({ viewport: { width: 320, height: 800 }, timezoneId: "Asia/Jerusalem", reducedMotion: "reduce" });
  mistakes = [];
  page.on("pageerror", (error) => mistakes.push(error.message));
  await page.route("**/*", (route) => (route.request().url().startsWith(SITE) ? route.continue() : route.abort()));
  await page.route(`${SITE}/blank`, (route) => route.fulfill({ contentType: "text/html", body: BLANK }));
  await page.goto(`${SITE}/blank`);
});
afterEach(async () => {
  await page.close();
  expect(mistakes).toEqual([]);
});

// Draws a card as Horizon does. What it sends is kept on the page.
async function draw(name: CardName, props: unknown, locale = "en", answer: object = { ok: true }): Promise<Locator> {
  await page.evaluate(async ([address, given, language, answered]) => {
    const card = await (window as any).loadCard(address);
    const host = document.createElement("div");
    host.id = "card";
    document.body.replaceChildren(host);
    const sent: unknown[] = [];
    const tell = async (type: string, payload: unknown) => (sent.push({ type, payload }), answered);
    const handle = card.default(host.attachShadow({ mode: "open" }), { props: given, locale: language, dir: language === "he" ? "rtl" : "ltr", onAction: tell, onForm: (data: unknown) => tell("FORM", data) });
    Object.assign(window, { handle, sent, contract: card.contract });
  }, [`${SITE}/${name}@${CARDS[name].version}.js`, props, locale, answer] as const);
  return page.locator("#card .card-root");
}
const readSent = (): Promise<Sent[]> => page.evaluate(() => (window as unknown as { sent: Sent[] }).sent);
const update = (props: unknown, focus: string | null = null) => page.evaluate(([next, id]) => (window as any).handle.update(next, id), [props, focus] as const);

// The platform's actions, from the dashboard's own migrations.
function readPlatformActions(): Map<string, string> {
  const database = new DatabaseSync(":memory:");
  for (const { queries } of migrations as { queries: string[] }[]) for (const query of queries) database.exec(query);
  const rows = database.prepare("SELECT action_type, payload_schema FROM action_definitions WHERE company_id IS NULL").all();
  return new Map(rows.map((row) => [String(row.action_type), String(row.payload_schema)]));
}
const ACTIONS = readPlatformActions();

// Every tap must be one the server knows, with a payload it takes.
async function expectSent(type: string, payload: Record<string, unknown>): Promise<void> {
  const sent = (await readSent()).at(-1);
  expect(sent).toEqual({ type, payload });
  const schema = ACTIONS.get(type);
  expect(schema, `${type} is no action of the platform`).toBeDefined();
  expect(constructZodSchema(schema!).strict().safeParse(payload).success).toBe(true);
}

describe("what is published", () => {
  it("runs on the same Svelte as Horizon", () => {
    const installed = JSON.parse(readFileSync(new URL("../node_modules/svelte/package.json", import.meta.url), "utf8")).version;
    const pinned = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).dependencies.svelte;
    expect([installed, pinned]).toEqual([SVELTE_VERSION, SVELTE_VERSION]);
  });

  it("is every card there is, in a list the dashboard can read", () => {
    const manifest = cardManifestSchema.parse(JSON.parse(readFileSync(new URL("../dist/manifest.json", import.meta.url), "utf8")));
    expect(manifest.cards.map((card) => card.name).sort()).toEqual([...CARD_NAMES].sort());
    expect(manifest.svelte).toBe(SVELTE_VERSION);
  });

  // Two modules that share a name would silently lose it in one file
  it("holds everything of Svelte that Horizon or a card may ask for", async () => {
    const names = await page.evaluate(async (address) => Object.keys(await (window as any).loadCard(address)), `${SITE}/runtime/svelte-${SVELTE_VERSION}.js`);
    const client = ["mount", "unmount", "untrack", "onMount", "tick", "flushSync", "from_html", "state", "derived", "user_effect", "each", "attach", "transition"];
    const own = await Promise.all([import("svelte/easing"), import("svelte/transition"), import("svelte/attachments"), import("svelte/reactivity")]);
    for (const name of [...client, ...own.flatMap((module) => Object.keys(module))]) expect(names, name).toContain(name);
  });

  it("brings no Svelte of its own", () => {
    for (const [name, { version }] of Object.entries(CARDS)) {
      const file = readFileSync(new URL(`../dist/${name}@${version}.js`, import.meta.url), "utf8");
      expect(file).toContain(`./runtime/svelte-${SVELTE_VERSION}.js`);
      expect(file.length).toBeLessThan(26_000);
    }
  });
});

describe.each(CARD_NAMES)("%s", (name) => {
  const samples = [...ENGLISH[name].map((sample) => ({ ...sample, locale: "en" })), ...(HEBREW[name] ?? ENGLISH[name]).map((sample) => ({ ...sample, locale: "he" }))];

  it.each(samples)("draws: $about ($locale)", async ({ props, locale }) => {
    expect(CARD_PROPS[name].safeParse(props).success).toBe(true);
    const card = await draw(name, props, locale);
    expect(await page.evaluate(() => (window as any).contract)).toBe(1);
    expect(await card.locator(".panel").first().isVisible()).toBe(true);
    expect((await card.innerText()).length).toBeGreaterThan(name === "videos" ? -1 : 5);
    expect(await card.innerText()).not.toMatch(/undefined|null|NaN|\{\w+\}|\[object/);
    // Nothing hangs over the edge of a small phone
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    // Every button says what it is
    for (const button of await card.locator("button").all()) expect(((await button.getAttribute("aria-label")) ?? (await button.innerText())).trim()).not.toBe("");
  });
});

describe("a tap", () => {
  const first = <Name extends CardName>(name: Name, index = 0) => ENGLISH[name][index]!.props;

  it("adds a product with what was chosen", async () => {
    const card = await draw("product", first("product"));
    await card.getByRole("radio", { name: "Medium" }).click();
    await card.getByRole("button", { name: "Add to cart" }).click();
    await expectSent("ADD_ITEM", { id: "shirt", quantity: 1, options: [{ id: "size", value: "m" }] });
  });

  it("adds from the list, or opens what has choices", async () => {
    const card = await draw("product-list", first("product-list", 1));
    await card.getByRole("button", { name: "Add: AirDops Drop 2" }).click();
    await expectSent("ADD_ITEM", { id: "drop2", quantity: 1 });
    await card.getByRole("button", { name: "Choose: Tour shirt" }).click();
    await expectSent("SHOW_PRODUCT", { id: "shirt" });
    expect(await card.getByRole("button", { name: "Sold out: AirDops Pro Max" }).isDisabled()).toBe(true);
  });

  it("opens a shelf", async () => {
    const card = await draw("product-list", first("product-list", 2));
    await card.getByRole("button", { name: "Skin care" }).click();
    await expectSent("SHOW_SHELF", { category: "Skin care" });
  });

  it("changes the cart, and the card follows the thread's own", async () => {
    const props = first("cart");
    const card = await draw("cart", props);
    await card.getByRole("button", { name: "One more: AirDops Drop 2" }).click();
    await expectSent("SET_QUANTITY", { id: "drop2", quantity: 3 });
    await card.getByRole("button", { name: "Take out: Tour shirt" }).click();
    await expectSent("SET_QUANTITY", { id: "shirt:xl", quantity: 0 });
    await update({ cart: { ...props.cart, lines: [{ ...props.cart.lines[0]!, quantity: 3, total: "$675.00" }], total: "$680.00" } });
    expect(await card.innerText()).toContain("$675.00");
    expect(await card.innerText()).not.toContain("Tour shirt");
    await card.getByRole("button", { name: "Check out" }).click();
    await expectSent("REVIEW_ORDER", {});
  });

  it("places an order", async () => {
    await (await draw("checkout", first("checkout"))).getByRole("button", { name: "Place the order" }).click();
    await expectSent("PLACE_ORDER", {});
    // The cart is empty now, and the card still says what was ordered
    await update({ cart: { ...first("checkout").cart, lines: [], itemCount: 0, total: "$0.00" } });
    expect(await page.locator("#card .card-root").innerText()).toContain("$483.00");
  });

  it("chooses a room, its dates, and checks the booking", async () => {
    await (await draw("room", first("room"))).getByRole("button", { name: "Choose this room: Garden room" }).click();
    await expectSent("CHOOSE_ROOMS", { rooms: ["garden"] });

    const card = await draw("booking", first("booking", 1));
    await card.getByLabel("Check-in").fill("2031-05-10");
    expect(await readSent()).toEqual([]);
    await card.getByLabel("Check-out").fill("2031-05-12");
    await expectSent("SET_ROOM_DATES", { rooms: [{ id: "sea", checkIn: "2031-05-10", checkOut: "2031-05-12" }] });

    const dated = await draw("booking", first("booking"));
    await dated.getByRole("button", { name: "Check the booking" }).click();
    await expectSent("REVIEW_ROOMS", {});
    await dated.getByRole("button", { name: "Take out" }).click();
    await expectSent("SET_ROOM_DATES", { rooms: [] });
  });

  it("picks a time in the visitor's own zone, or moves what is booked", async () => {
    const props = first("time-slots");
    const card = await draw("time-slots", props);
    await card.getByRole("button", { name: "9:00 AM" }).click();
    await expectSent("PICK_TIME", { startTime: "2030-01-15T07:00:00.000Z", timezone: "Asia/Jerusalem" });
    const moving = await draw("time-slots", { ...props, current: first("appointment").appointment });
    await moving.getByRole("tab", { name: /16/ }).click();
    await moving.getByRole("button", { name: "11:00 AM" }).click();
    await expectSent("MOVE_APPOINTMENT", { startTime: "2030-01-16T09:00:00.000Z", timezone: "Asia/Jerusalem" });
  });

  it("moves or cancels an appointment", async () => {
    const card = await draw("appointment", first("appointment"));
    await card.getByRole("button", { name: "Change the time" }).click();
    await expectSent("SHOW_TIMES", { skipSlotCheck: true });
    await card.getByRole("button", { name: "Cancel it" }).click();
    await expectSent("CANCEL_APPOINTMENT", {});
  });

  it("answers a question, once", async () => {
    const card = await draw("question", first("question"));
    await card.getByRole("button", { name: "Yes" }).click();
    await expectSent("ANSWER_QUESTION", { id: "job", answer: "Yes" });
    const open = await draw("question", first("question", 1));
    await open.getByRole("textbox").fill("  Haifa ");
    await open.getByRole("textbox").press("Enter");
    await expectSent("ANSWER_QUESTION", { id: "city", answer: "Haifa" });
  });

  it("opens a concert, an album, a person, a video and a plan", async () => {
    await (await draw("tours", first("tours"))).getByRole("button", { name: "Tickets: The Old Port" }).click();
    await expectSent("SHOW_TOUR", { id: "1" });
    await (await draw("tours", first("tours", 1))).getByRole("button", { name: "Add: Seat" }).click();
    await expectSent("ADD_ITEM", { id: "ticket-1", quantity: 1, options: [{ id: "ticket_type", value: "seat" }] });
    await (await draw("music", first("music", 1))).getByRole("button", { name: "Slow river" }).click();
    await expectSent("SHOW_ALBUM", { id: "a2" });
    await (await draw("people", first("people"))).getByRole("button", { name: "Brian Stone" }).click();
    await expectSent("SHOW_PERSON", { id: "p2" });
    await (await draw("videos", first("videos"))).getByRole("button", { name: "Slow river" }).click();
    await expectSent("SHOW_VIDEO", { id: "v2" });
    await (await draw("pricing", first("pricing"))).getByRole("button", { name: "Choose: Custom" }).click();
    await expectSent("CHOOSE_PLAN", { name: "Custom" });
  });
});

describe("a form", () => {
  it("sends its answers with its action, and says what is missing first", async () => {
    const card = await draw("form", ENGLISH.form[0]!.props);
    await card.getByRole("button", { name: "Book it" }).click();
    expect(await readSent()).toEqual([]);
    expect(await card.innerText()).toContain("This one is needed.");
    await card.getByLabel("Email").fill("dana@example.com");
    await card.getByRole("button", { name: "Book it" }).click();
    await expectSent("BOOK_APPOINTMENT", { name: "Dana Levi", email: "dana@example.com" });
  });

  it("sends personal answers past every action, and thanks", async () => {
    const card = await draw("form", ENGLISH.form[1]!.props);
    await card.getByLabel("Name").fill("Dana");
    await card.getByRole("radio", { name: "Sales" }).click();
    await card.getByRole("checkbox").check();
    await card.getByRole("button", { name: "Send" }).click();
    expect(await readSent()).toEqual([{ type: "FORM", payload: { name: "Dana", topic: "sales", agree: true } }]);
    expect(await card.innerText()).toContain("Thank you");
  });

  it("shows what the server refused", async () => {
    const card = await draw("form", ENGLISH.form[0]!.props, "en", { ok: false });
    await card.getByLabel("Email").fill("dana@example.com");
    await card.getByRole("button", { name: "Book it" }).click();
    expect(await card.getByRole("alert").innerText()).toContain("wasn't sent");
  });
});

describe("the one being spoken of", () => {
  it("steps forward and comes into sight", async () => {
    const { props } = ENGLISH["product-list"][1]!;
    const card = await draw("product-list", props);
    await update(props, "case");
    expect(await card.locator(".ahead").innerText()).toContain("Travel case");
    expect(await card.locator(".behind").count()).toBe(3);
    const box = (await card.locator(".ahead").boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
    // An id this card doesn't show dims nothing
    await update(props, "something-else");
    expect(await card.locator(".behind").count()).toBe(0);
  });
});

describe("what a tool answers", () => {
  it("is only ever words: no markup, no script addresses", async () => {
    const { product } = ENGLISH.product[0]!.props;
    const card = await draw("product", { product: { ...product, name: "<img src=x onerror=alert(1)>", imageUrl: "javascript:alert(1)" } });
    expect(await card.locator("h2").innerText()).toBe("<img src=x onerror=alert(1)>");
    expect(await card.locator("img").count()).toBe(0);
    const receipt = await draw("confirmation", { ...ENGLISH.confirmation[0]!.props, receiptUrl: "javascript:alert(1)" });
    expect(await receipt.locator("a").count()).toBe(0);
    const video = await draw("videos", { photos: [], videos: [{ ...ENGLISH.videos[1]!.props.videos[0]!, embedUrl: "https://evil.example/embed" }] });
    expect(await video.getByRole("button").isDisabled()).toBe(true);
  });
});
