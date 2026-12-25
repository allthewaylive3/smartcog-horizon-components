<!-- src/cards/booking/Card.svelte -->
<!-- The chosen rooms and their dates. It follows the thread's own booking, so dates said out loud show here. -->
<script lang="ts">
  import type { CartViewLine } from "@smartcog/shared/cardProps";
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import { addDays, getToday } from "../../kit/dates";
  import Picture from "../../kit/Picture.svelte";
  import Sums from "../../kit/Sums.svelte";
  import type { BookingWords } from "./index";

  let { props, words, send }: CardView<"booking", BookingWords> = $props();

  const rooms = $derived(props.cart.lines.filter((line) => line.kind === "room"));
  const isReady = $derived(rooms.length > 0 && rooms.every((room) => room.checkIn !== null && room.checkOut !== null));
  const today = getToday();
  // Dates typed here that the server doesn't have yet: it takes a stay only when both ends are there
  let typed = $state<Record<string, { checkIn: string; checkOut: string }>>({});
  const readStay = (room: CartViewLine) => typed[room.id] ?? { checkIn: room.checkIn ?? "", checkOut: room.checkOut ?? "" };

  const describe = (room: CartViewLine) => {
    const { checkIn, checkOut } = readStay(room);
    return { id: room.productId, ...(checkIn === "" || checkOut === "" ? {} : { checkIn, checkOut }) };
  };

  async function setDate(room: CartViewLine, end: "checkIn" | "checkOut", day: string): Promise<void> {
    const stay = { ...readStay(room), [end]: day };
    // Leaving before arriving makes no sense, so the other end moves along
    if (stay.checkIn !== "" && stay.checkOut !== "" && stay.checkOut <= stay.checkIn) {
      if (end === "checkIn") stay.checkOut = addDays(stay.checkIn, 1);
      else stay.checkIn = addDays(stay.checkOut, -1);
    }
    typed[room.id] = stay;
    if (stay.checkIn === "" || stay.checkOut === "") return;
    const answer = await send("SET_ROOM_DATES", { rooms: rooms.map(describe) });
    if (answer.ok) delete typed[room.id];
  }

  const remove = (room: CartViewLine) => send("SET_ROOM_DATES", { rooms: rooms.filter((one) => one.id !== room.id).map(describe) });
</script>

<section class="panel narrow">
  <div class="body">
    <p class="label">{words.title}</p>
    {#if rooms.length === 0}
      <p class="text">{words.empty}</p>
    {:else}
      <ul>
        {#each rooms as room (room.id)}
          {@const stay = readStay(room)}
          <li class="item">
            <div class="line top">
              <div class="thumb"><Picture src={room.imageUrl} shape="square" /></div>
              <div class="stack grow">
                <p class="title"><bdi>{room.name}</bdi></p>
                <p class="kicker"><bdi class="number">{room.price}</bdi> {words.night}</p>
              </div>
              <Button look="plain" onclick={() => remove(room)} label="{words.remove}: {room.name}">{words.remove}</Button>
            </div>
            <div class="dates">
              <label class="field"><span>{words.checkIn}</span><input class="input" type="date" min={today} value={stay.checkIn} onchange={(event) => setDate(room, "checkIn", event.currentTarget.value)} /></label>
              <label class="field"><span>{words.checkOut}</span><input class="input" type="date" min={addDays(stay.checkIn === "" ? today : stay.checkIn, 1)} value={stay.checkOut} onchange={(event) => setDate(room, "checkOut", event.currentTarget.value)} /></label>
            </div>
          </li>
        {/each}
      </ul>
      {#if isReady}<Sums cart={props.cart} words={words.sums} />{/if}
      <Button isWhole disabled={!isReady} onclick={() => send("REVIEW_ROOMS")}>{isReady ? words.next : words.needsDates}</Button>
    {/if}
  </div>
</section>
