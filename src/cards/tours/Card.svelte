<!-- src/cards/tours/Card.svelte -->
<!-- The concerts to come. One alone shows its tickets. -->
<script lang="ts">
  import type { CardProps } from "@smartcog/shared/cardProps";
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import { writeDay } from "../../kit/dates";
  import type { ToursWords } from "./index";

  type Event = CardProps<"tours">["events"][number];
  let { props, focus, words, locale, send }: CardView<"tours", ToursWords> = $props();

  const only = $derived(props.events.length === 1 ? props.events[0] : undefined);
  const buy = (event: Event, ticket: string | null) =>
    send("ADD_ITEM", { id: event.ticketId, quantity: 1, ...(ticket === null || event.ticketOption === null ? {} : { options: [{ id: event.ticketOption, value: ticket }] }) });
</script>

{#snippet date(event: Event)}
  <div class="date" aria-label={writeDay(event.date, locale, { day: "numeric", month: "long", year: "numeric" })}>
    <b class="number">{writeDay(event.date, locale, { day: "numeric" })}</b><small>{writeDay(event.date, locale, { month: "short" })}</small>
  </div>
{/snippet}

<section class="panel narrow">
  <div class="body">
    {#if props.events.length === 0}
      <p class="text">{words.none}</p>
    {:else if only !== undefined}
      <div class="item">
        {@render date(only)}
        <div class="stack">
          <h2 class="title large"><bdi>{only.venue}</bdi></h2>
          <p class="kicker"><bdi>{only.place}</bdi>, <bdi class="number">{only.time}</bdi></p>
        </div>
      </div>
      {#if only.description !== ""}<p class="text">{only.description}</p>{/if}
      {#if only.status === "few_left"}<p class="flag quiet">{words.few}</p>{/if}
      {#if only.status === "sold_out"}
        <p class="flag quiet">{words.soldOut}</p>
      {:else if only.ticketId !== null}
        <ul>
          {#each only.tickets as ticket (ticket.value)}
            <li class="item">
              <div class="stack"><p class="title">{ticket.label}</p><p class="number"><bdi>{ticket.price}</bdi></p></div>
              <Button isSmall onclick={() => buy(only, ticket.value)} label="{words.add}: {ticket.label}">{words.add}</Button>
            </li>
          {:else}
            <li class="item"><p class="number grow"><bdi>{only.priceFrom}</bdi></p><Button isSmall onclick={() => buy(only, null)}>{words.add}</Button></li>
          {/each}
        </ul>
      {/if}
    {:else}
      <ul>
        {#each props.events as event (event.id)}
          <li class={["item", focus !== null && focus !== event.id && "behind"]}>
            {@render date(event)}
            <div class="stack">
              <p class="title"><bdi>{event.venue}</bdi></p>
              <p class="kicker"><bdi>{event.place}</bdi>, <bdi class="number">{event.time}</bdi></p>
              {#if event.status === "few_left"}<p class="kicker strong">{words.few}</p>{/if}
            </div>
            <Button look="outline" isSmall disabled={event.status === "sold_out"} onclick={() => send("SHOW_TOUR", { id: event.id })} label="{event.status === 'sold_out' ? words.soldOut : words.tickets}: {event.venue}">
              {event.status === "sold_out" ? words.soldOut : words.tickets}
            </Button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</section>
