<!-- src/kit/Sums.svelte -->
<!-- What a cart comes to, line by line. Only what is charged or taken off shows; every amount is the server's. -->
<script lang="ts">
  import type { CartView } from "@smartcog/shared/cardProps";
  import type { SumsWords } from "./sumsWords";

  let { cart, words }: { cart: CartView; words: SumsWords } = $props();

  const parts = $derived([[words.discount, cart.discount], [words.shipping, cart.shipping], [words.tax, cart.tax]].filter((part): part is [string, string] => part[1] !== null));
</script>

<div>
  {#if parts.length > 0}
    <dl class="facts">
      <div><dt>{words.subtotal}</dt><dd class="number"><bdi>{cart.subtotal}</bdi></dd></div>
      {#each parts as [name, amount] (name)}<div><dt>{name}</dt><dd class="number"><bdi>{amount}</bdi></dd></div>{/each}
    </dl>
  {/if}
  <p class="total"><span>{words.total}</span><bdi class="number">{cart.total}</bdi></p>
</div>
