<script lang="ts">
	let email = $state('');
	let subscribed = $state(false);

	function subscribe(e: Event) {
		e.preventDefault();
		if (!email.trim()) return;
		subscribed = true;
	}
</script>

<footer class="footer">
	<div class="footer-grid">
		<div>
			<div class="footer-brand">
				<span class="footer-mark">E</span>
				<span class="display" style="font:600 17px var(--font-display)">EMKEI</span>
			</div>
			<p class="footer-blurb">
				Life Sciences Process Solutions empowering Africa's biomanufacturing ecosystem.
			</p>
		</div>

		<div>
			<div class="footer-h">Company</div>
			<div class="footer-links">
				<a href="/about">About</a>
				<a href="/services">Services</a>
				<a href="/blog">Blog</a>
			</div>
		</div>

		<div>
			<div class="footer-h">Support</div>
			<div class="footer-links">
				<a href="/faq">FAQ</a>
				<a href="/contact">Contact us</a>
				<a href="/contact">Company profile</a>
			</div>
		</div>

		<div>
			<div class="footer-h">Newsletter</div>
			{#if subscribed}
				<p class="footer-note">Thanks — you're subscribed. Watch your inbox for insights.</p>
			{:else}
				<p class="footer-note">Insights on Africa's biomanufacturing growth.</p>
				<form class="newsletter" onsubmit={subscribe}>
					<input
						type="email"
						required
						bind:value={email}
						placeholder="Your email"
						aria-label="Email address"
					/>
					<button type="submit" class="newsletter-btn" aria-label="Subscribe">→</button>
				</form>
			{/if}
		</div>
	</div>

	<div class="footer-legal">©2025 EMKEI Innovations. All Rights Reserved.</div>
</footer>

<style>
	.footer {
		background: var(--navy-deep);
		color: #fff;
		padding: 48px 40px 28px;
	}
	.footer-grid {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr 1fr;
		gap: 30px;
		padding-bottom: 34px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.12);
	}
	.footer-brand {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 14px;
	}
	.footer-mark {
		width: 28px;
		height: 28px;
		border-radius: 7px;
		background: var(--gold);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--navy);
		font: 700 14px var(--font-display);
	}
	.footer-blurb {
		font: 400 13.5px/1.6 var(--font-body);
		color: rgba(255, 255, 255, 0.6);
		margin: 0;
		max-width: 280px;
	}
	.footer-h {
		font: 600 12px var(--font-body);
		margin-bottom: 14px;
	}
	.footer-links {
		display: flex;
		flex-direction: column;
		gap: 9px;
	}
	.footer-links a {
		font: 400 13px var(--font-body);
		color: rgba(255, 255, 255, 0.62);
		transition: color 0.14s ease;
	}
	.footer-links a:hover {
		color: #fff;
	}
	.footer-note {
		font: 400 12.5px/1.55 var(--font-body);
		color: rgba(255, 255, 255, 0.6);
		margin: 0 0 12px;
	}
	.newsletter {
		display: flex;
		gap: 8px;
	}
	.newsletter input {
		flex: 1;
		min-width: 0;
		height: 38px;
		padding: 0 12px;
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 7px;
		background: rgba(255, 255, 255, 0.06);
		color: #fff;
		font: 400 13px var(--font-body);
	}
	.newsletter input::placeholder {
		color: rgba(255, 255, 255, 0.4);
	}
	.newsletter input:focus {
		outline: none;
		border-color: var(--gold);
	}
	.newsletter-btn {
		background: var(--gold);
		color: var(--navy);
		font: 600 14px var(--font-body);
		padding: 9px 14px;
		border-radius: 7px;
		cursor: pointer;
		border: none;
	}
	.newsletter-btn:hover {
		background: #b87c24;
	}
	.footer-legal {
		padding-top: 20px;
		font: 400 12px var(--font-body);
		color: rgba(255, 255, 255, 0.45);
	}
	@media (max-width: 860px) {
		.footer {
			padding: 40px 22px 24px;
		}
		.footer-grid {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
