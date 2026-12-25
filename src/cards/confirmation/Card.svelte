<!-- src/cards/confirmation/Card.svelte -->
<!-- The order went through: its number, what was in it, and the receipt. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import { isWebAddress } from "../../kit/links";
  import type { ConfirmationWords } from "./index";

  let { props, words }: CardView<"confirmation", ConfirmationWords> = $props();
</script>

<section class="panel narrow">
  <div class="body">
    <svg class="mark" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="22" cy="22" r="21" stroke-width="2" /><path d="M14 22.5l5.5 5.500L30.500 16.500" stroke-width="2.25" />
    </svg>
    <div class="stack">
      <h2 class="title large">{words.title}</h2>
      <p class="kicker number"><bdi>{props.orderNumber}</bdi></p>
    </div>
    <dl class="facts">
      {#each props.lines as line, index (index)}
        <div><dt><bdi>{line.name}</bdi>{#if line.quantity > 1}<span class="number">&nbsp;× {line.quantity}</span>{/if}</dt><dd class="number"><bdi>{line.total}</bdi></dd></div>
      {/each}
    </dl>
    <p class="total"><span>{words.total}</span><bdi class="number">{props.total}</bdi></p>
    {#if isWebAddress(props.receiptUrl)}<a class="button outline whole" href={props.receiptUrl} target="_blank" rel="noopener">{words.receipt}</a>{/if}
  </div>
</section>
