// gallery/gallery.ts
// Every card with invented answers, in the client colors a person picks. It loads the built files the way Horizon
// does, so what works here works there.
import type { CardModule } from "@smartcog/shared/cardContract";
import type { CardName } from "@smartcog/shared/cardProps";
import { buildClientColors } from "@smartcog/shared/colors";
import { CARDS } from "../src/manifest";
import { drawPicture } from "./pictures";
import { ENGLISH, HEBREW } from "./samples";

const COLORS = ["#d8380f", "#0f6b7d", "#fdc700", "#6d28a8"];
const chosen = { language: new URLSearchParams(location.search).get("language") ?? "en", color: `#${new URLSearchParams(location.search).get("color") ?? "d8380f"}` };
const output = document.querySelector("output")!;
const main = document.querySelector("main")!;

async function draw(): Promise<void> {
  main.replaceChildren();
  const colors = buildClientColors(chosen.color);
  const samples = chosen.language === "he" ? HEBREW : ENGLISH;
  for (const [name, { version, title }] of Object.entries(CARDS) as [CardName, (typeof CARDS)[CardName]][]) {
    const address = `./${name}@${version}.js`;
    const card = (await import(/* @vite-ignore */ new URL(address, location.href).href)) as CardModule<ShadowRoot>;
    for (const { about, props } of samples[name] ?? []) {
      const section = document.createElement("section");
      const heading = document.createElement("h2");
      heading.textContent = `${name}@${version} · ${title} · ${about}`;
      const host = document.createElement("div");
      host.dataset.card = name;
      host.style.cssText = `--action:${colors.action};--action-ink:${colors.actionInk};--accent-text:${colors.accentText};--stage-ink:#ededea`;
      section.append(heading, host);
      main.append(section);
      const tell = async (what: string, data: unknown): Promise<{ ok: true }> => {
        output.textContent = `${what} ${JSON.stringify(data)}`;
        await new Promise((done) => setTimeout(done, 500));
        return { ok: true };
      };
      const root = host.attachShadow({ mode: "open" });
      card.default(root, { props, locale: chosen.language, dir: chosen.language === "he" ? "rtl" : "ltr", onAction: tell, onForm: (data) => tell("a form", data) });
      for (const image of root.querySelectorAll<HTMLImageElement>("img")) replacePicture(image);
    }
  }
}

// The samples' pictures are on a server that doesn't exist, so they are drawn here.
function replacePicture(image: HTMLImageElement): void {
  const { hostname, pathname } = new URL(image.src);
  if (hostname === "pictures.example") image.src = `data:image/svg+xml,${encodeURIComponent(drawPicture(pathname.slice(1, -4)))}`;
}

// ===== What a person can change =====

function addChoice(parent: string, label: string, isOn: () => boolean, choose: () => void, color?: string): void {
  const button = document.createElement("button");
  button.type = "button";
  if (color === undefined) button.textContent = label;
  else {
    button.className = "swatch";
    button.ariaLabel = label;
    button.style.setProperty("--swatch", color);
  }
  const show = (): void => button.setAttribute("aria-pressed", String(isOn()));
  button.addEventListener("click", () => {
    choose();
    window.dispatchEvent(new Event("gallery"));
    void draw();
  });
  window.addEventListener("gallery", show);
  show();
  document.querySelector(parent)!.append(button, " ");
}

for (const [language, label] of [["en", "English"], ["he", "עברית"]] as const) addChoice("#languages", label, () => chosen.language === language, () => (chosen.language = language));
for (const color of COLORS) addChoice("#colors", `Client color ${color}`, () => chosen.color === color, () => (chosen.color = color), color);
void draw();
