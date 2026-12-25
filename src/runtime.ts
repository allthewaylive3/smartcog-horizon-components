// src/runtime.ts
// The one Svelte that Horizon and every card run on, as one file: runtime/svelte-<version>.js. The build points
// every import of Svelte here, so a page loads it once.
import "svelte/internal/disclose-version";

export * from "svelte/internal/client";
export * from "svelte";
export * from "svelte/attachments";
export * from "svelte/easing";
export * from "svelte/reactivity";
export * from "svelte/transition";
