<!-- src/cards/form/Card.svelte -->
<!-- A form drawn from its fields. Without an action its answers are personal: they are encrypted on the server,
	and no model reads them. -->
<script lang="ts">
  import type { FormField } from "@smartcog/shared/cardProps";
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import type { FormWords } from "./index";

  let { props, words, send, sendForm }: CardView<"form", FormWords> = $props();

  const form = $derived(props.form);
  // What was typed here, on top of what was filled in already
  let typed = $state<Record<string, string | boolean>>({});
  let wrong = $state<string[]>([]);
  let standing = $state<"open" | "sent" | "failed">("open");

  const read = (field: FormField): string | boolean => typed[field.name] ?? form.values[field.name] ?? (field.kind === "yes" ? false : "");
  const isEmpty = (field: FormField): boolean => read(field) === "" || read(field) === false;

  // What is given, each as the kind its field is. What was left empty isn't sent.
  const collect = (): Record<string, unknown> =>
    Object.fromEntries(form.fields.filter((field) => !isEmpty(field)).map((field) => [field.name, field.kind === "number" ? Number(read(field)) : read(field)]));

  function findWrong(field: FormField): boolean {
    if (isEmpty(field)) return field.isRequired;
    if (field.kind === "email") return !/^\S+@\S+\.\S+$/.test(String(read(field)).trim());
    return field.kind === "number" && !Number.isFinite(Number(read(field)));
  }

  async function submit(): Promise<void> {
    wrong = form.fields.filter(findWrong).map((field) => field.name);
    if (wrong.length > 0) return;
    const answer: { ok: boolean; fields?: string[] } = form.action === undefined ? await sendForm(collect()) : await send(form.action, collect());
    wrong = answer.fields ?? [];
    standing = answer.ok ? "sent" : wrong.length > 0 ? "open" : "failed";
  }

  const INPUT_TYPES = { text: "text", email: "email", phone: "tel", date: "date", number: "text" } as const;
  // Lets the visitor's browser fill in what it knows
  const FILL_IN: Record<string, "name" | "given-name" | "family-name" | "email" | "tel" | "organization" | "address-level2" | "bday"> = {
    name: "name", firstName: "given-name", lastName: "family-name", email: "email", phone: "tel", company: "organization", city: "address-level2", birthDate: "bday",
  };
</script>

<section class="panel narrow">
  {#if standing === "sent"}
    <div class="body" role="status">
      <h2 class="title large">{words.sent}</h2>
      {#if form.action === undefined}<p class="text">{words.sentAbout}</p>{/if}
    </div>
  {:else}
    <form class="body" novalidate onsubmit={(event) => { event.preventDefault(); void submit(); }}>
      {#if props.title !== "" || props.description !== ""}
        <div class="stack">
          {#if props.title !== ""}<h2 class="title large">{props.title}</h2>{/if}
          {#if props.description !== ""}<p class="text">{props.description}</p>{/if}
        </div>
      {/if}
      {#each form.fields as field (field.name)}
        {@const isWrong = wrong.includes(field.name)}
        {#if field.kind === "yes"}
          <label class="yes"><input type="checkbox" checked={read(field) === true} onchange={(event) => (typed[field.name] = event.currentTarget.checked)} aria-invalid={isWrong} /><span>{field.label}</span></label>
        {:else if field.kind === "choice" && (field.choices ?? []).length <= 5}
          <div class="field" role="radiogroup" aria-label={field.label}>
            <span>{field.label}{#if !field.isRequired}<small>{words.optional}</small>{/if}</span>
            <div class="chips">
              {#each field.choices ?? [] as choice (choice.value)}
                <button type="button" role="radio" class="chip" aria-checked={read(field) === choice.value} onclick={() => (typed[field.name] = choice.value)}>{choice.label}</button>
              {/each}
            </div>
          </div>
        {:else}
          <label class="field">
            <span>{field.label}{#if !field.isRequired}<small>{words.optional}</small>{/if}</span>
            {#if field.kind === "choice"}
              <select class="input" value={read(field)} onchange={(event) => (typed[field.name] = event.currentTarget.value)} aria-invalid={isWrong}>
                <option value="" disabled>{words.choose}</option>
                {#each field.choices ?? [] as choice (choice.value)}<option value={choice.value}>{choice.label}</option>{/each}
              </select>
            {:else if field.kind === "long"}
              <textarea class="input" dir="auto" value={String(read(field))} oninput={(event) => (typed[field.name] = event.currentTarget.value)} aria-invalid={isWrong}></textarea>
            {:else}
              <input class="input" type={INPUT_TYPES[field.kind]} inputmode={field.kind === "number" ? "decimal" : undefined} dir={field.kind === "text" ? "auto" : undefined}
                autocomplete={FILL_IN[field.name] ?? "on"} value={String(read(field))} oninput={(event) => (typed[field.name] = event.currentTarget.value)} aria-invalid={isWrong} />
            {/if}
          </label>
        {/if}
        {#if isWrong}<p class="wrong">{isEmpty(field) ? words.needed : words.wrong}</p>{/if}
      {/each}
      {#if standing === "failed"}<p class="wrong" role="alert">{words.failed}</p>{/if}
      <Button isWhole onclick={submit}>{form.submitLabel ?? words.send}</Button>
      {#if form.action === undefined}<p class="kicker">{words.safe}</p>{/if}
    </form>
  {/if}
</section>
