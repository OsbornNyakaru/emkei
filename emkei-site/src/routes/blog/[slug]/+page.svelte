<script lang="ts">
	import Placeholder from '$lib/components/Placeholder.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const post = $derived(data.post);
</script>

<svelte:head>
	<title>{post.title} — EMKEI</title>
	<meta name="description" content={post.excerpt} />
</svelte:head>

<article>
	<div class="back pad-x">
		<a class="back-link" href="/blog">← Back to blog</a>
	</div>

	<header class="article-head">
		<div class="article-tag">{post.tag}</div>
		<h1 class="article-h display">{post.title}</h1>
		<div class="article-meta">
			<span class="article-avatar"></span>
			{post.author} · {post.readingTime} · {post.date}
		</div>
	</header>

	<div class="article-hero">
		<Placeholder label="Article hero — production plant" full={true} radius="12px" />
	</div>

	<div class="article-body">
		<p class="lead">{post.body[0]}</p>
		<blockquote class="pull display">"{post.pullQuote}"</blockquote>
		{#each post.body.slice(1) as para (para)}
			<p>{para}</p>
		{/each}
		<h2 class="article-sub display">{post.subheading}</h2>
		<p>{post.subbody}</p>
	</div>
</article>

<style>
	.back {
		padding: 44px 40px 0;
	}
	.back-link {
		font: 600 13px var(--font-body);
		color: var(--blue);
	}
	.article-head {
		max-width: 720px;
		margin: 0 auto;
		padding: 30px 40px 20px;
	}
	.article-tag {
		font: 600 10px var(--font-mono);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--gold);
		margin-bottom: 16px;
	}
	.article-h {
		font: 700 40px/1.12 var(--font-display);
		color: var(--navy);
		letter-spacing: -0.02em;
		margin: 0;
	}
	.article-meta {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: 22px;
		color: var(--muted);
		font: 400 13px var(--font-body);
	}
	.article-avatar {
		width: 34px;
		height: 34px;
		border-radius: 50%;
		background: var(--icon-bg);
		flex: none;
	}
	.article-hero {
		height: 360px;
		max-width: 960px;
		margin: 12px auto;
		padding: 0 40px;
	}
	.article-body {
		max-width: 720px;
		margin: 0 auto;
		padding: 24px 40px 64px;
		font: 400 16.5px/1.75 var(--font-body);
		color: var(--text);
	}
	.article-body p {
		margin: 0 0 20px;
	}
	.pull {
		border-left: 3px solid var(--gold);
		padding: 4px 0 4px 22px;
		margin: 28px 0;
		font: 500 20px/1.5 var(--font-display);
		color: var(--navy);
	}
	.article-sub {
		font: 600 20px var(--font-display);
		color: var(--navy);
		margin: 32px 0 12px;
	}

	@media (max-width: 860px) {
		.back {
			padding: 32px 22px 0;
		}
		.article-head {
			padding: 24px 22px 16px;
		}
		.article-h {
			font-size: 30px;
		}
		.article-hero {
			height: 240px;
			padding: 0 22px;
		}
		.article-body {
			padding: 20px 22px 52px;
		}
	}
</style>
