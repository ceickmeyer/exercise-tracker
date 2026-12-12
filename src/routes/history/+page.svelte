<script lang="ts">
	import { dayByN, exercisesOf, units } from '#lib/program.ts';
	import { log, parseKey, progress, exportJson, importJson } from '#lib/log.svelte.ts';

	const entries = $derived(
		Object.keys(log)
			.filter((k) => Object.values(log[k].done).some((n) => n > 0))
			.sort()
			.reverse()
	);

	// Days in a row (ending today or yesterday) with anything logged.
	const streak = $derived.by(() => {
		const has = new Set(entries);
		const d = new Date();
		const key = (x: Date) => x.toLocaleDateString('sv-SE'); // YYYY-MM-DD in local time
		if (!has.has(key(d))) d.setDate(d.getDate() - 1);
		let n = 0;
		while (has.has(key(d))) {
			n++;
			d.setDate(d.getDate() - 1);
		}
		return n;
	});

	const thisWeek = $derived.by(() => {
		const start = new Date();
		start.setHours(0, 0, 0, 0);
		start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // Monday
		return entries.filter((k) => parseKey(k) >= start).length;
	});

	function summary(key: string) {
		const entry = log[key];
		const day = dayByN(entry.day);
		const items = exercisesOf(day).filter((ex) => (entry.done[ex.id] ?? 0) > 0);
		return {
			day,
			items: items.map((ex) => ({
				name: ex.name,
				partial: (entry.done[ex.id] ?? 0) < units(ex) ? `${entry.done[ex.id]}/${units(ex)}` : ''
			}))
		};
	}

	const fmt = (key: string) =>
		parseKey(key).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

	let message = $state('');

	function download() {
		const blob = new Blob([exportJson()], { type: 'application/json' });
		const a = document.createElement('a');
		a.href = URL.createObjectURL(blob);
		a.download = `exercise-log-${new Date().toLocaleDateString('sv-SE')}.json`;
		a.click();
		URL.revokeObjectURL(a.href);
	}

	async function restore(e: Event) {
		const input = e.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		input.value = '';
		if (!file) return;
		if (!confirm('Replace the log on this phone with the backup?')) return;
		try {
			importJson(await file.text());
			message = 'Backup restored.';
		} catch (err) {
			message = `Couldn't read that file: ${(err as Error).message}`;
		}
	}
</script>

<header>
	<a class="back" href="../">‹ Today</a>
	<h1>History</h1>
</header>

<div class="stats">
	<div><b>{streak}</b><span>day streak</span></div>
	<div><b>{thisWeek}</b><span>this week</span></div>
	<div><b>{entries.length}</b><span>days logged</span></div>
</div>

{#if entries.length === 0}
	<p class="empty">Nothing logged yet. Check off an exercise and it shows up here.</p>
{/if}

<div class="list">
	{#each entries as key (key)}
		{@const s = summary(key)}
		{@const p = progress(key)}
		<a class="entry" class:full={p.done === p.total} href="../?d={key}">
			<div class="row">
				<span class="when">{fmt(key)}</span>
				<span class="score">{p.done}/{p.total}</span>
			</div>
			<div class="what">Day {s.day.n} · {s.day.title}</div>
			<div class="items">
				{#each s.items as it (it.name)}
					<span>{it.name}{#if it.partial}<em> {it.partial}</em>{/if}</span>
				{/each}
			</div>
		</a>
	{/each}
</div>

<section class="backup">
	<h4>Backup</h4>
	<p>Your log is saved on this phone only. Save a backup now and then, or to move it to another device.</p>
	<div class="btns">
		<button onclick={download}>Save backup</button>
		<label class="btn">
			Restore…
			<input type="file" accept="application/json,.json" onchange={restore} hidden />
		</label>
	</div>
	{#if message}<p class="msg">{message}</p>{/if}
</section>

<style>
	header {
		margin-bottom: 16px;
	}
	.back {
		color: var(--accent-ink);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.95rem;
	}
	h1 {
		margin: 6px 0 0;
		font-size: 1.7rem;
		letter-spacing: -0.02em;
	}
	.stats {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
		margin-bottom: 18px;
	}
	.stats div {
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.stats b {
		font-size: 1.5rem;
		font-variant-numeric: tabular-nums;
	}
	.stats span {
		font-size: 0.78rem;
		color: var(--muted);
	}
	.empty {
		color: var(--muted);
	}
	.list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.entry {
		display: block;
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 18px;
		padding: 14px 16px;
		color: inherit;
		text-decoration: none;
	}
	.entry.full {
		background: var(--done-bg);
		border-color: var(--done-line);
	}
	.row {
		display: flex;
		justify-content: space-between;
		font-weight: 650;
	}
	.score {
		font-variant-numeric: tabular-nums;
		color: var(--done-ink);
	}
	.what {
		margin-top: 2px;
		font-size: 0.88rem;
		color: var(--accent-ink);
		font-weight: 600;
	}
	.items {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-top: 10px;
	}
	.items span {
		font-size: 0.8rem;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--chip);
		color: var(--muted);
	}
	.items em {
		margin-left: 4px;
		font-style: normal;
		opacity: 0.75;
	}
	.backup {
		margin-top: 30px;
	}
	h4 {
		margin: 0 2px 4px;
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.backup p {
		margin: 0 2px 10px;
		font-size: 0.88rem;
		color: var(--muted);
		line-height: 1.45;
	}
	.btns {
		display: flex;
		gap: 8px;
	}
	.btns button,
	.btn {
		flex: 1;
		text-align: center;
		padding: 12px;
		border-radius: 14px;
		border: 1px solid var(--line);
		background: var(--card);
		color: var(--ink);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
	.msg {
		margin-top: 10px;
	}
</style>
