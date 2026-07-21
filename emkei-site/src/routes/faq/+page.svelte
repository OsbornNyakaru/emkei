<script lang="ts">
	import { faqs } from '$lib/data';

	let open = $state(0);

	function toggle(i: number) {
		open = open === i ? -1 : i;
	}
</script>

<svelte:head>
	<title>FAQ — EMKEI</title>
	<meta
		name="description"
		content="Answers about EMKEI's biomanufacturing services, training, regulatory strengthening and lot release support across Africa."
	/>
</svelte:head>

<section class="faq pad-x">
	<div class="eyebrow" style="margin-bottom:14px">Support</div>
	<h1 class="faq-h display">Frequently asked questions</h1>
	<p class="faq-intro">
		Questions about our services, solutions, or how we support Africa's biomanufacturing growth?
		Explore the FAQs or get in touch.
	</p>

	<div class="faq-list">
		{#each faqs as q, i (q.question)}
			<div class="faq-item">
				<button
					class="faq-q"
					aria-expanded={open === i}
					aria-controls="faq-panel-{i}"
					onclick={() => toggle(i)}
				>
					<span class="faq-q-text display">{q.question}</span>
					<span class="faq-sign" aria-hidden="true">{open === i ? '−' : '+'}</span>
				</button>
				{#if open === i}
					<p id="faq-panel-{i}" class="faq-a">{q.answer}</p>
				{/if}
			</div>
		{/each}
	</div>

	<div class="faq-cta">
		<div>
			<div class="faq-cta-h display">Still have questions?</div>
			<p class="faq-cta-p">Our team responds within one business day.</p>
		</div>
		<a class="btn btn-gold" href="/contact">Contact our team</a>
	</div>
</section>

<style>
	.faq {
		padding: 56px 40px 64px;
	}
	.faq-h {
		font: 700 44px/1.05 var(--font-display);
		color: var(--navy);
		letter-spacing: -0.02em;
		margin: 0;
	}
	.faq-intro {
		font: 400 16px/1.6 var(--font-body);
		color: var(--muted);
		margin: 18px 0 34px;
		max-width: 600px;
	}
	.faq-list {
		max-width: 820px;
	}
	.faq-item {
		border-top: 1px solid var(--border);
	}
	.faq-q {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 20px;
		padding: 22px 0;
		background: none;
		border: none;
		cursor: pointer;
		text-align: left;
	}
	.faq-q-text {
		font: 600 17px/1.4 var(--font-display);
		color: var(--navy);
	}
	.faq-sign {
		font: 400 22px var(--font-body);
		color: var(--blue);
		flex: none;
		line-height: 1;
	}
	.faq-a {
		font: 400 15px/1.7 var(--font-body);
		color: var(--text-soft);
		margin: 0 0 22px;
		max-width: 720px;
	}

	.faq-cta {
		margin-top: 44px;
		background: var(--navy-deep);
		border-radius: 14px;
		padding: 40px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 30px;
	}
	.faq-cta-h {
		font: 600 22px var(--font-display);
		color: #fff;
		margin-bottom: 6px;
	}
	.faq-cta-p {
		font: 400 14px var(--font-body);
		color: rgba(255, 255, 255, 0.68);
		margin: 0;
	}

	@media (max-width: 860px) {
		.faq {
			padding: 44px 22px 52px;
		}
		.faq-h {
			font-size: 34px;
		}
		.faq-cta {
			flex-direction: column;
			align-items: flex-start;
			padding: 30px;
		}
	}
</style>
