<!-- src/kit/Button.svelte -->
<!-- A button that stays busy until what it asked for is done, so nothing is sent twice. -->
<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    onclick,
    look = "main",
    isSmall = false,
    isWhole = false,
    disabled = false,
    label,
    children,
  }: {
    onclick: () => Promise<unknown>;
    look?: "main" | "outline" | "plain";
    isSmall?: boolean;
    isWhole?: boolean;
    disabled?: boolean;
    // What a screen reader says, when the words on it aren't enough
    label?: string;
    children: Snippet;
  } = $props();

  let isBusy = $state(false);

  async function press(): Promise<void> {
    if (isBusy) return;
    isBusy = true;
    try {
      await onclick();
    } finally {
      isBusy = false;
    }
  }
</script>

<button type="button" class={["button", look, isSmall && "small", isWhole && "whole"]} {disabled} aria-busy={isBusy} aria-label={label} onclick={press}>
  {@render children()}
</button>
