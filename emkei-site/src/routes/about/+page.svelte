<script lang="ts">
	import Placeholder from '$lib/components/Placeholder.svelte';

	const pillars = [
		{
			no: '01',
			label: 'MISSION',
			text: "Empower Africa's ecosystem through integrated solutions that strengthen local manufacturing, transfer practical skills, and ensure regulatory readiness."
		},
		{
			no: '02',
			label: 'VISION',
			text: "The continent's most trusted partner in building resilient, self-reliant biomanufacturing infrastructure."
		},
		{
			no: '03',
			label: 'VALUES',
			text: 'Scientific integrity, local empowerment, collaboration, regulatory excellence, and African-led innovation.'
		}
	];
</script>

<svelte:head>
	<title>About — EMKEI</title>
	<meta
		name="description"
		content="EMKEI shapes Africa's biomanufacturing future — sustainable health outcomes through local manufacturing, scalable technologies and workforce empowerment."
	/>
</svelte:head>

<section class="split about-hero">
	<div class="about-intro">
		<div class="eyebrow" style="margin-bottom:18px">About EMKEI</div>
		<h1 class="about-h display">Shaping Africa's biomanufacturing future.</h1>
		<p class="about-p">
			Our purpose is grounded in driving sustainable health outcomes through local manufacturing,
			scalable technologies, and workforce empowerment — led by Africans, for Africa.
		</p>
	</div>
	<Placeholder label="Team / facility" height="400px" />
</section>

<section class="mvv pad-x">
	<div class="mvv-grid">
		{#each pillars as p (p.no)}
			<div class="mvv-col">
				<div class="mvv-label">{p.no} / {p.label}</div>
				<p class="mvv-text">{p.text}</p>
			</div>
		{/each}
	</div>
</section>

<section class="about-cta">
	<div class="about-cta-h display">Want the full story?</div>
	<p class="about-cta-p">Download our company profile or reach out to the team.</p>
	<div class="about-cta-actions">
		<a class="btn btn-outline" href="/contact">Company profile</a>
		<a class="btn btn-primary" href="/contact">Contact us</a>
	</div>
</section>

<style>
	.about-hero {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
	}
	.about-intro {
		padding: 60px 44px;
	}
	.about-h {
		font: 700 44px/1.06 var(--font-display);
		color: var(--navy);
		letter-spacing: -0.02em;
		margin: 0;
	}
	.about-p {
		font: 400 16px/1.65 var(--font-body);
		color: var(--text-soft);
		margin: 24px 0 0;
	}

	.mvv {
		padding: 56px 40px 64px;
		background: var(--paper);
		border-top: 1px solid var(--border);
	}
	.mvv-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 2px solid var(--navy);
	}
	.mvv-col {
		padding: 30px 26px 8px;
		border-right: 1px solid #e6e6e0;
	}
	.mvv-col:last-child {
		border-right: none;
	}
	.mvv-label {
		font: 600 11px var(--font-mono);
		color: var(--gold);
		margin-bottom: 14px;
	}
	.mvv-text {
		font: 400 15px/1.6 var(--font-body);
		color: var(--text);
		margin: 0;
	}

	.about-cta {
		padding: 56px 40px 64px;
		text-align: center;
	}
	.about-cta-h {
		font: 600 24px var(--font-display);
		color: var(--navy);
		margin-bottom: 6px;
	}
	.about-cta-p {
		font: 400 14.5px var(--font-body);
		color: var(--muted);
		margin: 0 0 22px;
	}
	.about-cta-actions {
		display: flex;
		gap: 12px;
		justify-content: center;
		flex-wrap: wrap;
	}

	@media (max-width: 860px) {
		.about-intro {
			padding: 44px 22px;
		}
		.about-h {
			font-size: 34px;
		}
		.mvv {
			padding: 40px 22px 48px;
		}
		.mvv-grid {
			grid-template-columns: 1fr;
		}
		.mvv-col {
			border-right: none;
			border-bottom: 1px solid #e6e6e0;
			padding-bottom: 20px;
		}
		.about-cta {
			padding: 44px 22px 52px;
		}
	}
</style>
