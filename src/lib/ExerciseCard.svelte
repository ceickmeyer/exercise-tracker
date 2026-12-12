<script lang="ts">
	import { units, type Exercise } from './program.ts';

	let { ex, count, onchange }: { ex: Exercise; count: number; onchange: (n: number) => void } = $props();

	const total = $derived(units(ex));
	const done = $derived(count >= total);

	// Tapping set i marks sets 1..i done; tapping the last done set again undoes it.
	function tapSet(i: number) {
		onchange(count === i ? i - 1 : i);
	}
</script>

<article class="card" class:done>
	<div class="top">
		<div class="title">
			<h3>{ex.name}</h3>
			<div class="chips">
				{#if ex.weight}<span class="chip weight">{ex.weight}</span>{/if}
				{#if ex.target}<span class="chip">{ex.target}</span>{/if}
			</div>
		</div>
		<button
			class="check"
			aria-label={done ? `Mark ${ex.name} not done` : `Mark ${ex.name} done`}
			aria-pressed={done}
			onclick={() => onchange(done ? 0 : total)}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
		</button>
	</div>

	{#if total > 1}
		<div class="sets" role="group" aria-label="Sets">
			{#each { length: total }, i (i)}
				<button class="set" class:on={i < count} aria-pressed={i < count} onclick={() => tapSet(i + 1)}>
					{i + 1}
				</button>
			{/each}
		</div>
	{/if}

	{#if ex.how}
		<details>
			<summary>How to</summary>
			<p>{ex.how}</p>
		</details>
	{/if}
</article>

<style>
	.card {
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 18px;
		padding: 14px 14px 12px 16px;
		box-shadow: var(--shadow);
		transition:
			background 0.2s,
			border-color 0.2s;
	}
	.card.done {
		background: var(--done-bg);
		border-color: var(--done-line);
	}
	.top {
		display: flex;
		align-items: flex-start;
		gap: 12px;
	}
	.title {
		flex: 1;
		min-width: 0;
	}
	h3 {
		margin: 2px 0 6px;
		font-size: 1.06rem;
		font-weight: 650;
		letter-spacing: -0.01em;
	}
	.done h3 {
		color: var(--done-ink);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.chip {
		font-size: 0.8rem;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--chip);
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
	.chip.weight {
		background: var(--accent-soft);
		color: var(--accent-ink);
		font-weight: 600;
	}
	.check {
		flex: none;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 2px solid var(--line-strong);
		background: transparent;
		display: grid;
		place-items: center;
		padding: 0;
		cursor: pointer;
	}
	.check svg {
		width: 22px;
		height: 22px;
		fill: none;
		stroke: var(--line-strong);
		stroke-width: 2.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.done .check {
		background: var(--done);
		border-color: var(--done);
	}
	.done .check svg {
		stroke: #fff;
	}
	.sets {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 12px;
	}
	.set {
		width: 40px;
		height: 40px;
		border-radius: 12px;
		border: 1.5px solid var(--line-strong);
		background: transparent;
		color: var(--muted);
		font: inherit;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		cursor: pointer;
	}
	.set.on {
		background: var(--done);
		border-color: var(--done);
		color: #fff;
	}
	details {
		margin-top: 10px;
	}
	summary {
		font-size: 0.85rem;
		color: var(--accent-ink);
		font-weight: 600;
		cursor: pointer;
		list-style: none;
		width: fit-content;
		padding: 4px 0;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary::after {
		content: ' ▾';
	}
	details[open] summary::after {
		content: ' ▴';
	}
	p {
		margin: 6px 0 2px;
		font-size: 0.92rem;
		line-height: 1.5;
		color: var(--muted);
	}
</style>
