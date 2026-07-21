<script lang="ts">
	import Placeholder from '$lib/components/Placeholder.svelte';
	import { posts } from '$lib/data';

	const homeServices = [
		{
			no: '01',
			title: 'Strategic consultancy',
			desc: 'Actionable roadmaps and regulatory clarity tailored to African markets.'
		},
		{
			no: '02',
			title: 'Capacity building & training',
			desc: 'Skilled local workforce, operational readiness, and sustainable know-how.'
		},
		{
			no: '03',
			title: 'Ecosystem strengthening',
			desc: 'Stronger institutions, policy alignment, and long-term manufacturing capacity.'
		}
	];

	const stats = [
		{ big: '6+', label: 'African countries served' },
		{ big: 'WHO', label: 'ML3 pathway support' },
		{ big: '4', label: 'core service pillars' },
		{ big: '100%', label: 'locally-grounded solutions' }
	];
</script>

<svelte:head>
	<title>EMKEI — Driving Africa's biomanufacturing breakthroughs</title>
	<meta
		name="description"
		content="EMKEI Innovations delivers strategic biomanufacturing consultancy, capacity building and regulatory system strengthening across Africa."
	/>
</svelte:head>

<!-- HERO -->
<section class="hero">
	<div class="hero-dots" aria-hidden="true"></div>
	<div class="hero-inner">
		<div class="chip">
			<span class="chip-dot"></span>Kenya-based · pan-African reach
		</div>
		<h1 class="hero-h1 display">
			Driving Africa's biomanufacturing <span class="accent">breakthroughs.</span>
		</h1>
		<p class="hero-sub">
			Strategic planning grounded in local realities — from feasibility to GMP-ready manufacturing
			and regulatory excellence.
		</p>
		<div class="hero-actions">
			<a class="btn btn-gold" href="/services">Explore our services</a>
			<a class="btn btn-ghost-light" href="/contact">Partner with us →</a>
		</div>
	</div>
</section>

<!-- TRUSTED BAND -->
<section class="trusted">
	<span class="trusted-label">Trusted alongside</span>
	<div class="trusted-logos">
		<span>WHO</span><span>USAID</span><span>GIZ</span><span>Africa CDC</span><span>SAHPRA</span>
	</div>
</section>

<!-- STATS -->
<section class="stats grid-4">
	{#each stats as s, i (s.label)}
		<div class="stat" class:no-border={i === stats.length - 1}>
			<div class="stat-big display">{s.big}</div>
			<div class="stat-label">{s.label}</div>
		</div>
	{/each}
</section>

<!-- SERVICES -->
<section class="services pad-x">
	<div class="eyebrow" style="margin-bottom:8px">What we do, what you gain</div>
	<h2 class="section-h display">Strategic biomanufacturing consultancy</h2>
	<div class="grid-3 svc-grid">
		{#each homeServices as svc (svc.no)}
			<a class="svc-card card-link" href="/services">
				<div class="svc-num display">{svc.no}</div>
				<div class="svc-title display">{svc.title}</div>
				<p class="svc-desc">{svc.desc}</p>
			</a>
		{/each}
	</div>
</section>

<!-- FEATURE SPLIT -->
<section class="split feature">
	<Placeholder label="Bioreactor / process shot" height="320px" />
	<div class="feature-text">
		<div class="eyebrow" style="margin-bottom:16px">Capacity building</div>
		<h2 class="feature-h display">Skills are the real infrastructure.</h2>
		<p class="feature-p">
			Customized technical training in fermentation, purification, scale-up and GMP compliance — from
			operator level to training-of-trainers, matched to your equipment and regulatory context.
		</p>
		<a class="btn btn-outline" href="/about">Learn about EMKEI →</a>
	</div>
</section>

<!-- LATEST NEWS -->
<section class="news pad-x">
	<div class="news-head">
		<h2 class="section-h display" style="margin-bottom:0">Latest news</h2>
		<a class="news-more" href="/blog">View more →</a>
	</div>
	<div class="grid-3 news-grid">
		{#each posts as p (p.slug)}
			<a class="news-card card-link" href="/blog/{p.slug}">
				<Placeholder label={p.img} height="150px" />
				<div class="news-body">
					<div class="news-tag">{p.tag}</div>
					<div class="news-title display">{p.title}</div>
				</div>
			</a>
		{/each}
	</div>
</section>

<style>
	.hero {
		background: var(--navy-deep);
		padding: 64px 40px 70px;
		position: relative;
		overflow: hidden;
	}
	.hero-dots {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1.3px, transparent 1.3px);
		background-size: 26px 26px;
		opacity: 0.6;
	}
	.hero-inner {
		position: relative;
	}
	.chip {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font: 500 12px var(--font-body);
		color: var(--blue-light);
		background: rgba(47, 107, 168, 0.2);
		border: 1px solid rgba(147, 193, 230, 0.25);
		padding: 6px 12px;
		border-radius: 20px;
		margin-bottom: 24px;
	}
	.chip-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--blue-light);
		display: inline-block;
	}
	.hero-h1 {
		font: 700 66px/1.02 var(--font-display);
		color: #fff;
		letter-spacing: -0.03em;
		max-width: 860px;
		margin: 0;
	}
	.accent {
		color: var(--blue-light);
	}
	.hero-sub {
		font: 400 18px/1.6 var(--font-body);
		color: rgba(255, 255, 255, 0.7);
		margin: 26px 0 34px;
		max-width: 520px;
	}
	.hero-actions {
		display: flex;
		gap: 14px;
		flex-wrap: wrap;
	}

	.trusted {
		display: flex;
		align-items: center;
		gap: 32px;
		padding: 18px 40px;
		background: var(--navy-band);
	}
	.trusted-label {
		font: 500 11px var(--font-mono);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.42);
		white-space: nowrap;
	}
	.trusted-logos {
		display: flex;
		gap: 26px;
		flex: 1;
		justify-content: space-between;
		font: 600 15px var(--font-display);
		color: rgba(255, 255, 255, 0.72);
		flex-wrap: wrap;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		border-bottom: 1px solid var(--border);
	}
	.stat {
		padding: 26px 30px;
		border-right: 1px solid var(--border);
	}
	.stat.no-border {
		border-right: none;
	}
	.stat-big {
		font: 600 30px var(--font-display);
		color: var(--navy);
	}
	.stat-label {
		font: 400 12.5px var(--font-body);
		color: var(--muted);
		margin-top: 4px;
	}

	.services {
		padding: 56px 40px 60px;
		background: var(--paper);
	}
	.section-h {
		font: 600 30px var(--font-display);
		color: var(--navy);
		margin: 0 0 28px;
		letter-spacing: -0.01em;
	}
	.svc-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}
	.svc-card {
		background: #fff;
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 26px;
		display: block;
		color: inherit;
	}
	.svc-num {
		width: 38px;
		height: 38px;
		border-radius: 8px;
		background: var(--icon-bg);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--blue);
		font: 600 15px var(--font-display);
		margin-bottom: 16px;
	}
	.svc-title {
		font: 600 16px var(--font-display);
		color: var(--navy);
		margin-bottom: 8px;
	}
	.svc-desc {
		font: 400 13.5px/1.55 var(--font-body);
		color: var(--muted);
		margin: 0;
	}

	.split {
		display: grid;
		grid-template-columns: 1fr 1fr;
	}
	.feature-text {
		padding: 48px 44px;
		background: #fff;
	}
	.feature-h {
		font: 600 26px/1.2 var(--font-display);
		color: var(--navy);
		margin: 0 0 14px;
		letter-spacing: -0.01em;
	}
	.feature-p {
		font: 400 14.5px/1.65 var(--font-body);
		color: var(--text-soft);
		margin: 0 0 22px;
	}

	.news {
		padding: 56px 40px 60px;
		background: var(--paper);
		border-top: 1px solid var(--border);
	}
	.news-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 26px;
	}
	.news-more {
		cursor: pointer;
		font: 600 13px var(--font-body);
		color: var(--blue);
	}
	.news-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}
	.news-card {
		background: #fff;
		border: 1px solid var(--border);
		border-radius: 10px;
		overflow: hidden;
		display: block;
		color: inherit;
	}
	.news-body {
		padding: 18px;
	}
	.news-tag {
		font: 600 10px var(--font-mono);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--gold);
		margin-bottom: 8px;
	}
	.news-title {
		font: 600 15px/1.35 var(--font-display);
		color: var(--navy);
	}

	@media (max-width: 860px) {
		.hero {
			padding: 48px 22px 52px;
		}
		.trusted {
			padding: 16px 22px;
			flex-wrap: wrap;
			gap: 14px;
		}
		.stats {
			grid-template-columns: 1fr 1fr;
		}
		.stat:nth-child(2) {
			border-right: none;
		}
		.services,
		.news {
			padding: 44px 22px;
		}
		.feature-text {
			padding: 36px 22px;
		}
	}
</style>
