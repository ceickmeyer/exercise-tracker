<script lang="ts">
	import type { LayoutProps } from './$types';
	let { children }: LayoutProps = $props();
</script>

<main>
	{@render children()}
</main>

<style>
	:global(:root) {
		--bg: #f4f2ee;
		--card: #ffffff;
		--ink: #1b1c1f;
		--muted: #5d6068;
		--line: #e6e2da;
		--line-strong: #c9c4ba;
		--chip: #f1eee8;
		--accent: #e2672f;
		--accent-soft: #fbe6da;
		--accent-ink: #b84a17;
		--done: #2f9e6a;
		--done-bg: #eef8f2;
		--done-line: #bfe3cf;
		--done-ink: #1f6e49;
		--shadow: 0 1px 2px rgba(30, 25, 15, 0.05);
		color-scheme: light dark;
	}
	@media (prefers-color-scheme: dark) {
		:global(:root) {
			--bg: #111214;
			--card: #1b1c20;
			--ink: #eceae6;
			--muted: #a3a6ad;
			--line: #2a2c31;
			--line-strong: #474a52;
			--chip: #26282d;
			--accent: #f07a43;
			--accent-soft: #3a2519;
			--accent-ink: #f59a6c;
			--done: #34a873;
			--done-bg: #15241c;
			--done-line: #24503a;
			--done-ink: #7bd3a6;
			--shadow: none;
		}
	}
	:global(html) {
		background: var(--bg);
		-webkit-text-size-adjust: 100%;
	}
	:global(body) {
		margin: 0;
		background: var(--bg);
		color: var(--ink);
		font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, 'Segoe UI', Roboto, sans-serif;
		-webkit-tap-highlight-color: transparent;
	}
	:global(button) {
		touch-action: manipulation;
	}
	main {
		max-width: 560px;
		margin: 0 auto;
		padding: calc(env(safe-area-inset-top) + 14px) 14px calc(env(safe-area-inset-bottom) + 40px);
	}
</style>
