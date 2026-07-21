<script lang="ts">
	import Placeholder from '$lib/components/Placeholder.svelte';
	import { posts } from '$lib/data';
</script>

<svelte:head>
	<title>Blog — EMKEI</title>
	<meta
		name="description"
		content="Latest news and insights on Africa's biomanufacturing ecosystem from EMKEI Innovations."
	/>
</svelte:head>

<section class="blog pad-x">
	<div class="eyebrow" style="margin-bottom:14px">From our blog &amp; event fanpage</div>
	<h1 class="blog-h display">Latest news &amp; insights</h1>

	<div class="blog-grid">
		{#each posts as p (p.slug)}
			<a class="blog-card card-link" href="/blog/{p.slug}">
				<Placeholder label={p.img} height="180px" />
				<div class="blog-body">
					<div class="blog-tag">{p.tag}</div>
					<div class="blog-title display">{p.title}</div>
					<span class="blog-read">Read article →</span>
				</div>
			</a>
		{/each}
	</div>
</section>

<style>
	.blog {
		padding: 56px 40px 64px;
	}
	.blog-h {
		font: 700 44px/1.05 var(--font-display);
		color: var(--navy);
		letter-spacing: -0.02em;
		margin: 0 0 36px;
	}
	.blog-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 24px;
	}
	.blog-card {
		border: 1px solid var(--border);
		border-radius: 12px;
		overflow: hidden;
		display: block;
		color: inherit;
	}
	.blog-body {
		padding: 22px;
	}
	.blog-tag {
		font: 600 10px var(--font-mono);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--gold);
		margin-bottom: 10px;
	}
	.blog-title {
		font: 600 17px/1.35 var(--font-display);
		color: var(--navy);
		margin-bottom: 10px;
	}
	.blog-read {
		font: 600 13px var(--font-body);
		color: var(--blue);
	}

	@media (max-width: 860px) {
		.blog {
			padding: 44px 22px 52px;
		}
		.blog-h {
			font-size: 34px;
		}
		.blog-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
