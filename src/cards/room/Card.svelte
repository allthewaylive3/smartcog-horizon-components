<!-- src/cards/room/Card.svelte -->
<!-- A hotel's rooms, side by side. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import { bringIntoSight, getStep } from "../../kit/focus";
  import Picture from "../../kit/Picture.svelte";
  import type { RoomWords } from "./index";

  let { props, focus, words, send }: CardView<"room", RoomWords> = $props();

  const ids = $derived(props.rooms.map((room) => room.id));
</script>

{#if props.rooms.length === 0}
  <section class="panel"><div class="body"><p class="text">{words.none}</p></div></section>
{:else}
  <ul class="row">
    {#each props.rooms as room (room.id)}
      {@const step = getStep(room.id, focus, ids)}
      <li class={["panel", step]} {@attach bringIntoSight(step === "ahead")}>
        <div class="body">
          <Picture src={room.imageUrl} alt={room.name} />
          <div class="stack">
            <h2 class="title"><bdi>{room.name}</bdi></h2>
            <p class="kicker clamp">{room.description}</p>
          </div>
          {#if room.details.length > 0}
            <dl class="facts">
              {#each room.details as detail (detail.label)}<div><dt>{detail.label}</dt><dd>{detail.value}</dd></div>{/each}
            </dl>
          {/if}
          <div class="foot stack">
            <p class="price"><bdi>{room.price}</bdi><small>{words.night}</small></p>
            <Button isWhole onclick={() => send("CHOOSE_ROOMS", { rooms: [room.id] })} disabled={!room.isAvailable} label="{words.choose}: {room.name}">{room.isAvailable ? words.choose : words.taken}</Button>
          </div>
        </div>
      </li>
    {/each}
  </ul>
{/if}
