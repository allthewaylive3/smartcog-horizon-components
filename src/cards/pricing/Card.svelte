<!-- src/cards/pricing/Card.svelte -->
<!-- Plans side by side. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import { bringIntoSight, getStep } from "../../kit/focus";
  import type { PricingWords } from "./index";

  let { props, focus, words, send }: CardView<"pricing", PricingWords> = $props();

  const ids = $derived(props.plans.map((plan) => plan.id));
</script>

<ul class="row">
  {#each props.plans as plan (plan.id)}
    {@const step = getStep(plan.id, focus, ids)}
    <li class={["panel", step]} {@attach bringIntoSight(step === "ahead")}>
      <div class="body">
        <div class="line">
          <h2 class="title large"><bdi>{plan.name}</bdi></h2>
          {#if plan.isRecommended}<span class="flag">{words.recommended}</span>{/if}
        </div>
        <p class="price cost"><bdi>{plan.price}</bdi>{#if plan.unit !== ""}<small>{plan.unit}</small>{/if}</p>
        <p class="text">{plan.description}</p>
        <ul class="features">{#each plan.features as feature (feature)}<li>{feature}</li>{/each}</ul>
        {#if props.buttonLabel !== ""}
          <div class="foot"><Button isWhole look={plan.isRecommended ? "main" : "outline"} onclick={() => send("CHOOSE_PLAN", { name: plan.name })} label="{props.buttonLabel}: {plan.name}">{props.buttonLabel}</Button></div>
        {/if}
      </div>
    </li>
  {/each}
</ul>
{#if props.note !== ""}<p class="note">{props.note}</p>{/if}
