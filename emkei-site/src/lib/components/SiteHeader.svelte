<script lang="ts">
	import { page } from '$app/state';
	import { navItems } from '$lib/data';

	function isActive(href: string): boolean {
		const path = page.url.pathname;
		if (href === '/') return path === '/';
		if (href === '/blog') return path.startsWith('/blog');
		return path === href || path.startsWith(href + '/');
	}
</script>

<header class="header">
	<a class="brand" href="/" aria-label="EMKEI home">
		<span class="brand-mark">E</span>
		<span class="brand-name display">EMKEI</span>
	</a>

	<nav class="nav-links" aria-label="Primary">
		{#each navItems as item (item.href)}
			<a class="nav-link" class:active={isActive(item.href)} href={item.href}>{item.label}</a>
		{/each}
	</nav>

	<a class="btn btn-primary header-cta" href="/contact">Contact us</a>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 20;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 18px 40px;
		background: rgba(255, 255, 255, 0.92);
		backdrop-filter: blur(8px);
		border-bottom: 1px solid var(--border);
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.brand-mark {
		width: 28px;
		height: 28px;
		border-radius: 7px;
		background: var(--navy);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--gold);
		font: 700 14px var(--font-display);
	}
	.brand-name {
		font: 600 17px var(--font-display);
		color: var(--navy);
		letter-spacing: -0.01em;
	}
	.nav-links {
		display: flex;
		gap: 28px;
		align-items: center;
	}
	.nav-link {
		font: 500 13.5px var(--font-body);
		color: var(--nav-ink);
		border-bottom: 2px solid transparent;
		padding-bottom: 2px;
		transition:
			color 0.14s ease,
			border-color 0.14s ease;
	}
	.nav-link:hover {
		color: var(--blue);
	}
	.nav-link.active {
		font-weight: 600;
		color: var(--blue);
		border-bottom-color: var(--gold);
	}
	.header-cta {
		padding: 11px 20px;
	}
	@media (max-width: 860px) {
		.header {
			padding: 14px 22px;
		}
	}
</style>
