<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import ExerciseCard from '#lib/ExerciseCard.svelte';
	import { DAYS, TIPS, dayByN } from '#lib/program.ts';
	import { dateKey, parseKey, dayFor, defaultDay, setDay, setCount, progress, log } from '#lib/log.svelte.ts';

	let today = $state(dateKey());

	// Re-check the date when the app comes back to the foreground (it may have been open overnight).
	onMount(() => {
		const refresh = () => {
			if (document.visibilityState === 'visible') today = dateKey();
		};
		document.addEventListener('visibilitychange', refresh);
		return () => document.removeEventListener('visibilitychange', refresh);
	});

	const selected = $derived.by(() => {
		const d = page.url.searchParams.get('d');
		return d && /^\d{4}-\d\d-\d\d$/.test(d) ? d : today;
	});
	const isToday = $derived(selected === today);
	const day = $derived(dayByN(dayFor(selected)));
	const prog = $derived(progress(selected));
	const done = $derived(log[selected]?.done ?? {});

	const week = $derived.by(() => {
		const end = parseKey(today);
		return Array.from({ length: 7 }, (_, i) => {
			const d = new Date(end);
			d.setDate(end.getDate() - 6 + i);
			return dateKey(d);
		});
	});

	function pick(key: string) {
		goto(key === today ? '?' : `?d=${key}`, { replace: true, reset: false });
	}

	// Keep the selected day pill visible in the scrolling row.
	let daysEl: HTMLDivElement | undefined = $state();
	$effect(() => {
		day.n;
		daysEl?.querySelector<HTMLElement>('.sel')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
	});

	const longDate = (key: string) =>
		parseKey(key).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
	const weekday = (key: string) => parseKey(key).toLocaleDateString(undefined, { weekday: 'narrow' });
</script>

<header>
	<div class="date">
		<p class="eyebrow">{isToday ? 'Today' : 'Logging for'}</p>
		<h1>{longDate(selected)}</h1>
	</div>
	<a class="history" href="history/">History</a>
</header>

<nav class="week" aria-label="This week">
	{#each week as key (key)}
		{@const p = progress(key)}
		<button
			class="wd"
			class:sel={key === selected}
			class:full={p.done === p.total && p.started}
			onclick={() => pick(key)}
		>
			<span class="wl">{weekday(key)}</span>
			<span class="wn">{parseKey(key).getDate()}</span>
			<span class="ring" style:--p={p.total ? p.done / p.total : 0} class:started={p.started}></span>
		</button>
	{/each}
</nav>

<div class="days" role="tablist" aria-label="Workout day" bind:this={daysEl}>
	{#each DAYS as d (d.n)}
		<button
			role="tab"
			aria-selected={d.n === day.n}
			class:sel={d.n === day.n}
			onclick={() => setDay(selected, d.n)}
		>
			<b>{d.n}</b>
			<span>{d.short}</span>
		</button>
	{/each}
</div>
{#if day.n !== defaultDay(selected)}
	<p class="swapped">
		Swapped in Day {day.n} for this date.
		<button class="link" onclick={() => setDay(selected, defaultDay(selected))}>Back to Day {defaultDay(selected)}</button>
	</p>
{/if}

<section class="hero">
	<p class="eyebrow">Day {day.n}</p>
	<h2>{day.title}</h2>
	<div class="bar"><span style:width="{prog.total ? (prog.done / prog.total) * 100 : 0}%"></span></div>
	<p class="count">
		{#if prog.done === prog.total}All done 🎉{:else}{prog.done} of {prog.total} done{/if}
	</p>
</section>

{#each day.sections as section (section.title)}
	<section class="group">
		<h4>{section.title}</h4>
		{#if section.note}<p class="note">{section.note}</p>{/if}
		<div class="cards">
			{#each section.items as ex (ex.id)}
				<ExerciseCard {ex} count={done[ex.id] ?? 0} onchange={(n) => setCount(selected, ex.id, n)} />
			{/each}
		</div>
	</section>
{/each}

<details class="tips">
	<summary>General form tips</summary>
	<ul>
		{#each TIPS as tip (tip)}<li>{tip}</li>{/each}
	</ul>
</details>

<style>
	header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 12px;
		margin-bottom: 14px;
	}
	.eyebrow {
		margin: 0;
		font-size: 0.78rem;
		font-weight: 650;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}
	h1 {
		margin: 2px 0 0;
		font-size: 1.7rem;
		letter-spacing: -0.02em;
	}
	.history {
		color: var(--accent-ink);
		font-weight: 600;
		text-decoration: none;
		padding: 8px 12px;
		border-radius: 999px;
		background: var(--accent-soft);
		font-size: 0.9rem;
	}

	.week {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		gap: 6px;
		margin-bottom: 12px;
	}
	.wd {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 3px;
		padding: 7px 0 8px;
		border-radius: 14px;
		border: 1px solid transparent;
		background: transparent;
		color: var(--ink);
		font: inherit;
		cursor: pointer;
	}
	.wd.sel {
		background: var(--card);
		border-color: var(--line);
		box-shadow: var(--shadow);
	}
	.wl {
		font-size: 0.72rem;
		color: var(--muted);
		font-weight: 600;
	}
	.wn {
		font-size: 1rem;
		font-weight: 650;
		font-variant-numeric: tabular-nums;
	}
	.ring {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: conic-gradient(var(--done) calc(var(--p) * 360deg), var(--line) 0);
		mask: radial-gradient(circle, transparent 3.5px, #000 4px);
	}
	.ring:not(.started) {
		opacity: 0.6;
	}
	.full .ring {
		mask: none;
	}

	.days {
		display: flex;
		gap: 6px;
		overflow-x: auto;
		scrollbar-width: none;
		margin: 0 -14px 4px;
		padding: 2px 14px 6px;
	}
	.days::-webkit-scrollbar {
		display: none;
	}
	.days button {
		flex: none;
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 8px 12px;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: var(--card);
		color: var(--muted);
		font: inherit;
		font-size: 0.85rem;
		cursor: pointer;
	}
	.days button b {
		font-variant-numeric: tabular-nums;
	}
	.days button.sel {
		background: var(--accent);
		border-color: var(--accent);
		color: #fff;
	}
	.swapped {
		margin: 4px 2px 0;
		font-size: 0.82rem;
		color: var(--muted);
	}
	.link {
		background: none;
		border: none;
		padding: 0 0 0 4px;
		color: var(--accent-ink);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.hero {
		margin: 16px 2px 8px;
	}
	h2 {
		margin: 2px 0 10px;
		font-size: 1.45rem;
		letter-spacing: -0.02em;
	}
	.bar {
		height: 8px;
		border-radius: 999px;
		background: var(--line);
		overflow: hidden;
	}
	.bar span {
		display: block;
		height: 100%;
		background: var(--done);
		border-radius: inherit;
		transition: width 0.3s;
	}
	.count {
		margin: 6px 0 0;
		font-size: 0.85rem;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}

	.group {
		margin-top: 22px;
	}
	h4 {
		margin: 0 2px 4px;
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.note {
		margin: 0 2px 10px;
		font-size: 0.88rem;
		color: var(--muted);
		line-height: 1.45;
	}
	.cards {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 8px;
	}

	.tips {
		margin-top: 28px;
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 18px;
		padding: 14px 16px;
	}
	.tips summary {
		font-weight: 650;
		cursor: pointer;
	}
	.tips ul {
		margin: 10px 0 0;
		padding-left: 18px;
		color: var(--muted);
		font-size: 0.92rem;
		line-height: 1.5;
	}
	.tips li + li {
		margin-top: 6px;
	}
</style>
