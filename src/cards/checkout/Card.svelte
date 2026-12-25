<!-- src/cards/checkout/Card.svelte -->
<!-- The order or the booking before it is placed: everything in it, and what it comes to. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import { writeDay } from "../../kit/dates";
  import Sums from "../../kit/Sums.svelte";
  import type { CheckoutWords } from "./index";

  let { props, words, locale, send }: CardView<"checkout", CheckoutWords> = $props();

  const cart = $derived(props.cart);
  const isBooking = $derived(cart.lines.some((line) => line.kind === "room"));
  const writeStay = (from: string, to: string): string => [from, to].map((day) => writeDay(day, locale, { day: "numeric", month: "short" })).join(" – ");
</script>

<section class="panel narrow">
  <div class="body">
    <div class="stack">
      <p class="label">{isBooking ? words.booking : words.order}</p>
      <p class="amount"><bdi>{cart.total}</bdi></p>
    </div>
    <ul>
      {#each cart.lines as line (line.id)}
        <li class="item">
          <div class="stack">
            <p class="title"><bdi>{line.name}</bdi></p>
            <p class="kicker">
              {#if line.checkIn !== null && line.checkOut !== null}{writeStay(line.checkIn, line.checkOut)}
              {:else}{[`${words.quantity} ${line.quantity}`, ...Object.values(line.options)].join(", ")}{/if}
            </p>
          </div>
          <p class="number"><bdi>{line.total}</bdi></p>
        </li>
      {/each}
    </ul>
    <Sums {cart} words={words.sums} />
    <Button isWhole onclick={() => send("PLACE_ORDER")} disabled={cart.lines.length === 0}>{isBooking ? words.book : words.place}</Button>
  </div>
</section>
