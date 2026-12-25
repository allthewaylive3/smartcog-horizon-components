// src/kit/defineCard.svelte.ts
// Turns a Svelte component into a card's file: it draws in the shadow root it is given, takes new props, and
// tells what was tapped. Everything a card needs from outside comes through here.
import type { CardHandle, CardOptions, CardFormAnswer, CardAnswer } from "@smartcog/shared/cardContract";
import type { CardName, CardProps } from "@smartcog/shared/cardProps";
import { mount, unmount } from "svelte";
import type { Component } from "svelte";
import sheet from "./card.css?inline";

// A card's own words, in each language it speaks. English is what it falls back on.
export type Dictionary<Words> = { en: Words; he: Words; es: Words };

// What a card's component is given.
export interface CardView<Name extends CardName, Words> {
  props: CardProps<Name>;
  // The id of the thing being spoken of, or null
  focus: string | null;
  words: Words;
  locale: string;
  send(actionType: string, payload?: Record<string, unknown>): Promise<CardAnswer>;
  sendForm(data: Record<string, unknown>): Promise<CardFormAnswer>;
}

type Mount = (target: ShadowRoot, options: CardOptions) => CardHandle;

export function defineCard<Name extends CardName, Words>(_name: Name, component: Component<CardView<Name, Words>>, dictionary: Dictionary<Words>, css = ""): Mount {
  return (target, options) => {
    const styles = new CSSStyleSheet();
    styles.replaceSync(sheet + css);
    target.adoptedStyleSheets = [...target.adoptedStyleSheets, styles];
    target.host.setAttribute("dir", options.dir);
    target.host.setAttribute("lang", options.locale);

    const root = document.createElement("div");
    root.className = "card-root";
    target.append(root);

    // The tool's answer is trusted to have the shape cardProps.ts gives it: our own functions are held to it.
    // One of a company's own that doesn't fit throws here, and Horizon leaves the card out
    const view: CardView<Name, Words> = $state({
      props: options.props as CardProps<Name>,
      focus: null,
      words: dictionary[options.locale as keyof Dictionary<Words>] ?? dictionary.en,
      locale: options.locale,
      send: (actionType, payload = {}) => options.onAction(actionType, $state.snapshot(payload) as Record<string, unknown>),
      sendForm: (data) => options.onForm($state.snapshot(data) as Record<string, unknown>),
    });
    const drawn = mount(component, { target: root, props: view });

    return {
      update(props, focus) {
        view.props = props as CardProps<Name>;
        view.focus = focus;
      },
      destroy() {
        void unmount(drawn);
        root.remove();
      },
    };
  };
}
