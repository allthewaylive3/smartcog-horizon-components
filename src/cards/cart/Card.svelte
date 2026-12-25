<!-- src/cards/cart/Card.svelte -->
<!-- The cart. It follows the thread's own cart, so a change made by voice shows here too. -->
<script lang="ts">
  import type { CartViewLine } from "@smartcog/shared/cardProps";
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import Picture from "../../kit/Picture.svelte";
  import Sums from "../../kit/Sums.svelte";
  import type { CartWords } from "./index";

  let { props, words, send }: CardView<"cart", CartWords> = $props();

  const cart = $derived(props.cart);
  // The line that is being changed. Its buttons wait, so two quick taps can't cross
  let changing = $state<string | null>(null);

  async function change(line: CartViewLine, quantity: number): Promise<void> {
    changing = line.id;
    await send("SET_QUANTITY", { id: line.id, quantity });
    changing = null;
  }
</script>

<section class="panel narrow">
  <div class="body">
    <p class="label">{words.title}</p>
    {#if cart.lines.length === 0}
      <p class="text">{words.empty}</p>
    {:else}
      <ul>
        {#each cart.lines as line (line.id)}
          <li class="item">
            <div class="thumb"><Picture src={line.imageUrl} shape="square" /></div>
            <div class="stack">
              <p class="title"><bdi>{line.name}</bdi></p>
              {#if Object.keys(line.options).length > 0}<p class="kicker">{Object.values(line.options).join(", ")}</p>{/if}
              <div class="steps">
                <button type="button" class="round" disabled={changing !== null} aria-label="{line.quantity === 1 ? words.remove : words.less}: {line.name}" onclick={() => change(line, line.quantity - 1)}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    {#if line.quantity === 1}<path d="M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.5 8.500h6l.5-8.500" />{:else}<path d="M3.500 8h9" />{/if}
                  </svg>
                </button>
                <span class="number count" aria-label="{words.quantity}: {line.quantity}">{line.quantity}</span>
                <button type="button" class="round" disabled={changing !== null} aria-label="{words.more}: {line.name}" onclick={() => change(line, line.quantity + 1)}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3.500 8h9M8 3.500v9" /></svg>
                </button>
              </div>
            </div>
            <p class="number"><bdi>{line.total}</bdi></p>
          </li>
        {/each}
      </ul>
      <Sums {cart} words={words.sums} />
      <Button isWhole onclick={() => send("REVIEW_ORDER")}>{words.checkOut}</Button>
    {/if}
  </div>
</section>
