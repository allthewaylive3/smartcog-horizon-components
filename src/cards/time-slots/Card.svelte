<!-- src/cards/time-slots/Card.svelte -->
<!-- Free times, by day, in the visitor's own time zone. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import { getTimeZone, writeMoment } from "../../kit/dates";
  import type { TimeSlotsWords } from "./index";

  let { props, words, locale, send }: CardView<"time-slots", TimeSlotsWords> = $props();

  const timezone = getTimeZone();
  // The server's days are in UTC. A late time can be tomorrow where the visitor is, so the days are made again
  const days = $derived.by(() => {
    const byDay = new Map<string, string[]>();
    for (const start of props.days.flatMap((day) => day.starts)) {
      const key = writeMoment(start, "en-CA", { year: "numeric", month: "2-digit", day: "2-digit" });
      byDay.set(key, [...(byDay.get(key) ?? []), start]);
    }
    return [...byDay].map(([key, starts]) => ({ key, starts }));
  });
  let pickedDay = $state<string | null>(null);
  const day = $derived(days.find((one) => one.key === pickedDay) ?? days[0]);
  let sending = $state<string | null>(null);

  async function pick(startTime: string): Promise<void> {
    sending = startTime;
    await send(props.current === null ? "PICK_TIME" : "MOVE_APPOINTMENT", { startTime, timezone });
    sending = null;
  }
</script>

<section class="panel narrow">
  <div class="body">
    <div class="stack">
      <h2 class="title"><bdi>{props.title}</bdi></h2>
      <p class="kicker">{words.minutes.replace("{count}", String(props.durationMinutes))}</p>
    </div>
    {#if props.current !== null}
      <p class="text">{words.now} {writeMoment(props.current.start, locale, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}</p>
    {/if}
    {#if day === undefined}
      <p class="text">{words.none}</p>
    {:else}
      <div class="days" role="tablist" aria-label={words.days}>
        {#each days as one (one.key)}
          <button type="button" role="tab" class="day" aria-selected={one.key === day.key} onclick={() => (pickedDay = one.key)}>
            <small>{writeMoment(one.starts[0]!, locale, { weekday: "short" })}</small>
            <b class="number">{writeMoment(one.starts[0]!, locale, { day: "numeric" })}</b>
            <small>{writeMoment(one.starts[0]!, locale, { month: "short" })}</small>
          </button>
        {/each}
      </div>
      <div class="times">
        {#each day.starts as start (start)}
          <button type="button" class="chip number" disabled={sending !== null} aria-pressed={sending === start} onclick={() => pick(start)}>
            <bdi>{writeMoment(start, locale, { hour: "numeric", minute: "2-digit" })}</bdi>
          </button>
        {/each}
      </div>
      <p class="kicker">{words.zone} <bdi>{timezone.replaceAll("_", " ")}</bdi></p>
    {/if}
  </div>
</section>
