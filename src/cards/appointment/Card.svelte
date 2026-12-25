<!-- src/cards/appointment/Card.svelte -->
<!-- Where an appointment stands, and the way to move or cancel it. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import { writeMoment } from "../../kit/dates";
  import { isWebAddress } from "../../kit/links";
  import type { AppointmentWords } from "./index";

  let { props, words, locale, send }: CardView<"appointment", AppointmentWords> = $props();

  const appointment = $derived(props.appointment);
  const isStanding = $derived(appointment !== null && ["booked", "moved", "updated"].includes(props.status));
</script>

<section class="panel narrow">
  <div class="body">
    <div class="stack">
      <h2 class="title large">{words.titles[props.status]}</h2>
      {#if props.message !== undefined && props.message !== ""}<p class="text">{props.message}</p>{/if}
    </div>
    {#if appointment !== null && props.status !== "none"}
      <dl class={["facts", !isStanding && "past"]}>
        <div><dt>{words.what}</dt><dd><bdi>{appointment.title}</bdi></dd></div>
        <div><dt>{words.day}</dt><dd>{writeMoment(appointment.start, locale, { weekday: "long", day: "numeric", month: "long" })}</dd></div>
        <div><dt>{words.time}</dt><dd class="number"><bdi>{writeMoment(appointment.start, locale, { hour: "numeric", minute: "2-digit" })}</bdi></dd></div>
        {#if appointment.name !== ""}<div><dt>{words.name}</dt><dd><bdi>{appointment.name}</bdi></dd></div>{/if}
        {#if appointment.email !== ""}<div><dt>{words.email}</dt><dd><bdi>{appointment.email}</bdi></dd></div>{/if}
      </dl>
    {/if}
    {#if isStanding}
      {#if isWebAddress(appointment?.meetingUrl)}<a class="button main whole" href={appointment.meetingUrl} target="_blank" rel="noopener">{words.join}</a>{/if}
      <div class="line">
        <Button look="outline" isSmall onclick={() => send("SHOW_TIMES", { skipSlotCheck: true })}>{words.move}</Button>
        <Button look="plain" onclick={() => send("CANCEL_APPOINTMENT")}>{words.cancel}</Button>
      </div>
    {:else}
      <Button isWhole onclick={() => send("SHOW_TIMES", { skipSlotCheck: true })}>{words.find}</Button>
    {/if}
  </div>
</section>
