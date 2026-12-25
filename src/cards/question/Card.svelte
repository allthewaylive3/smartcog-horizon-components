<!-- src/cards/question/Card.svelte -->
<!-- One question of a questionnaire at a time. A tap brings the next one at once; saying the answer does too. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import type { QuestionWords } from "./index";

  let { props, words, send }: CardView<"question", QuestionWords> = $props();

  let typed = $state("");
  let sending = $state<string | null>(null);

  async function answer(text: string): Promise<void> {
    if (props.question === null || text.trim() === "" || sending !== null) return;
    sending = text;
    const { ok } = await send("ANSWER_QUESTION", { id: props.question.id, answer: text.trim() });
    if (ok) typed = "";
    sending = null;
  }
</script>

<section class="panel narrow">
  <div class="body">
    {#if props.question !== null}
      <div class="stack">
        <p class="kicker number">{words.step.replace("{step}", String(props.step)).replace("{total}", String(props.total))}</p>
        <div class="way" role="presentation"><i style:width="{Math.min(100, ((props.step - 1) / Math.max(1, props.total)) * 100)}%"></i></div>
      </div>
      {#if props.isPaused}<p class="flag quiet">{words.paused}</p>{/if}
      <h2 class="title large">{props.question.text}</h2>
      {#if props.question.choices.length > 0}
        <div class="choices">
          {#each props.question.choices as choice (choice)}
            <button type="button" class="choice" disabled={sending !== null} aria-pressed={sending === choice} onclick={() => answer(choice)}>{choice}</button>
          {/each}
        </div>
      {:else}
        <form class="own" onsubmit={(event) => { event.preventDefault(); void answer(typed); }}>
          <input class="input" dir="auto" maxlength="500" aria-label={props.question.text} bind:value={typed} />
          <Button onclick={() => answer(typed)} disabled={typed.trim() === ""}>{words.next}</Button>
        </form>
      {/if}
    {:else}
      <h2 class="title large">{words.done}</h2>
      <dl class="facts">
        {#each props.answers as one (one.id)}<div><dt>{one.question}</dt><dd>{one.answer}</dd></div>{/each}
      </dl>
    {/if}
  </div>
</section>
