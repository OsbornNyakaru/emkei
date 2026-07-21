<script lang="ts">
	import Placeholder from '$lib/components/Placeholder.svelte';
	import { services } from '$lib/data';
</script>

<svelte:head>
	<title>Services — EMKEI</title>
	<meta
		name="description"
		content="Biomanufacturing consultancy, capacity building, regulatory system strengthening and lot release systems — locally relevant, globally aligned."
	/>
</svelte:head>

<section class="svc-hero pad-x">
	<div class="eyebrow" style="color:var(--blue-light);margin-bottom:18px">Our services</div>
	<h1 class="svc-hero-h display">What we do, what you gain</h1>
	<p class="svc-hero-p">
		We partner with organizations across Africa to implement biomanufacturing solutions that are
		locally relevant, globally aligned, and built for long-term impact.
	</p>
</section>

<section class="svc-list pad-x">
	{#each services as s (s.no)}
		<div class="svc-row">
			<div class="svc-no display">{s.no}</div>
			<div>
				<div class="svc-row-title display">{s.title}</div>
				<p class="svc-row-desc">{s.desc}</p>
			</div>
			<div class="svc-row-img">
				<Placeholder label={s.img} full={true} radius="8px" />
			</div>
		</div>
	{/each}
</section>

<section class="svc-cta pad-x">
	<div>
		<div class="svc-cta-h display">Have a program in mind?</div>
		<p class="svc-cta-p">
			From feasibility studies to GMP training and regulatory system strengthening — let's scope it
			together.
		</p>
	</div>
	<a class="btn btn-primary" href="/contact">Contact our team</a>
</section>

<style>
	.svc-hero {
		padding: 60px 40px 40px;
		background: var(--navy-deep);
		color: #fff;
	}
	.svc-hero-h {
		font: 700 48px/1.05 var(--font-display);
		letter-spacing: -0.02em;
		max-width: 760px;
		margin: 0;
	}
	.svc-hero-p {
		font: 400 17px/1.6 var(--font-body);
		color: rgba(255, 255, 255, 0.7);
		margin: 22px 0 0;
		max-width: 560px;
	}

	.svc-list {
		padding: 56px 40px 40px;
	}
	.svc-row {
		display: grid;
		grid-template-columns: 64px 1fr auto;
		gap: 26px;
		align-items: start;
		padding: 30px 0;
		border-top: 1px solid var(--border);
	}
	.svc-no {
		font: 600 34px var(--font-display);
		color: var(--blue-light);
	}
	.svc-row-title {
		font: 600 21px var(--font-display);
		color: var(--navy);
		margin-bottom: 8px;
	}
	.svc-row-desc {
		font: 400 15px/1.65 var(--font-body);
		color: var(--text-soft);
		margin: 0;
		max-width: 620px;
	}
	.svc-row-img {
		width: 160px;
		height: 100px;
	}

	.svc-cta {
		margin: 20px 40px 60px;
		background: var(--paper);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 40px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 30px;
	}
	.svc-cta-h {
		font: 600 24px var(--font-display);
		color: var(--navy);
		margin-bottom: 8px;
	}
	.svc-cta-p {
		font: 400 14.5px/1.6 var(--font-body);
		color: var(--muted);
		margin: 0;
		max-width: 520px;
	}

	@media (max-width: 860px) {
		.svc-hero {
			padding: 48px 22px 32px;
		}
		.svc-hero-h {
			font-size: 34px;
		}
		.svc-list {
			padding: 40px 22px 24px;
		}
		.svc-row {
			grid-template-columns: 44px 1fr;
		}
		.svc-row-img {
			display: none;
		}
		.svc-cta {
			margin: 20px 22px 48px;
			flex-direction: column;
			align-items: flex-start;
			padding: 30px;
		}
	}
</style>
