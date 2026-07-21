<script lang="ts">
	let name = $state('');
	let email = $state('');
	let org = $state('');
	let message = $state('');
	let submitted = $state(false);
	let touched = $state(false);

	const emailValid = $derived(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
	const valid = $derived(name.trim() !== '' && emailValid && message.trim() !== '');

	function submit(e: Event) {
		e.preventDefault();
		touched = true;
		if (!valid) return;
		submitted = true;
	}

	function reset() {
		name = '';
		email = '';
		org = '';
		message = '';
		submitted = false;
		touched = false;
	}
</script>

<svelte:head>
	<title>Contact — EMKEI</title>
	<meta
		name="description"
		content="Get in touch with EMKEI Innovations to build Africa's biomanufacturing capacity together. Based in Nairobi, Kenya."
	/>
</svelte:head>

<section class="split contact">
	<div class="contact-info">
		<div class="eyebrow" style="color:var(--blue-light);margin-bottom:18px">Get in touch</div>
		<h1 class="contact-h display">Let's build Africa's biomanufacturing capacity — together.</h1>
		<div class="contact-details">
			<div>
				<div class="contact-k">Location</div>
				Nairobi, Kenya
			</div>
			<div>
				<div class="contact-k">Email</div>
				<a href="mailto:contact@emkei.org" class="contact-email">contact@emkei.org</a>
			</div>
		</div>
	</div>

	<div class="contact-form-wrap">
		{#if submitted}
			<div class="success" role="status">
				<div class="success-icon">✓</div>
				<div class="success-h display">Message sent</div>
				<p class="success-p">
					Thanks, {name.split(' ')[0] || 'there'}. Our team responds within one business day.
				</p>
				<button class="btn btn-outline" onclick={reset}>Send another message</button>
			</div>
		{:else}
			<form class="contact-form" onsubmit={submit} novalidate>
				<div class="field">
					<label for="name">Full name</label>
					<input
						id="name"
						type="text"
						bind:value={name}
						class:invalid={touched && name.trim() === ''}
					/>
				</div>
				<div class="field">
					<label for="email">Email</label>
					<input
						id="email"
						type="email"
						bind:value={email}
						class:invalid={touched && !emailValid}
					/>
					{#if touched && !emailValid}
						<span class="err">Enter a valid email address.</span>
					{/if}
				</div>
				<div class="field">
					<label for="org">Organization</label>
					<input id="org" type="text" bind:value={org} />
				</div>
				<div class="field">
					<label for="message">How can we help?</label>
					<textarea
						id="message"
						rows="4"
						bind:value={message}
						class:invalid={touched && message.trim() === ''}
					></textarea>
				</div>
				<button type="submit" class="btn btn-primary submit-btn">Send message</button>
			</form>
		{/if}
	</div>
</section>

<style>
	.contact {
		display: grid;
		grid-template-columns: 1fr 1fr;
		min-height: 520px;
	}
	.contact-info {
		padding: 60px 44px;
		background: var(--navy-deep);
		color: #fff;
	}
	.contact-h {
		font: 700 40px/1.08 var(--font-display);
		letter-spacing: -0.02em;
		margin: 0;
	}
	.contact-details {
		margin-top: 36px;
		display: flex;
		flex-direction: column;
		gap: 20px;
		font: 400 15px var(--font-body);
		color: rgba(255, 255, 255, 0.82);
	}
	.contact-k {
		font: 600 11px var(--font-mono);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.45);
		margin-bottom: 6px;
	}
	.contact-email {
		color: rgba(255, 255, 255, 0.82);
	}
	.contact-email:hover {
		color: #fff;
	}

	.contact-form-wrap {
		padding: 60px 44px;
	}
	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 18px;
		max-width: 420px;
	}
	.field {
		display: flex;
		flex-direction: column;
	}
	.field label {
		font: 600 12px var(--font-body);
		color: var(--navy);
		margin-bottom: 7px;
	}
	.field input,
	.field textarea {
		border: 1px solid var(--border-strong);
		border-radius: 8px;
		background: #fafafa;
		font: 400 14px var(--font-body);
		color: var(--navy);
		padding: 0 12px;
	}
	.field input {
		height: 44px;
	}
	.field textarea {
		padding: 12px;
		resize: vertical;
		min-height: 110px;
	}
	.field input:focus,
	.field textarea:focus {
		outline: none;
		border-color: var(--blue);
		background: #fff;
	}
	.field .invalid {
		border-color: #c0492f;
		background: #fdf5f3;
	}
	.err {
		font: 400 12px var(--font-body);
		color: #c0492f;
		margin-top: 6px;
	}
	.submit-btn {
		width: 100%;
		margin-top: 4px;
	}

	.success {
		max-width: 420px;
		padding: 36px 32px;
		border: 1px solid var(--border);
		border-radius: 12px;
		background: var(--paper);
	}
	.success-icon {
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: var(--icon-bg);
		color: var(--blue);
		display: flex;
		align-items: center;
		justify-content: center;
		font: 700 20px var(--font-display);
		margin-bottom: 18px;
	}
	.success-h {
		font: 600 22px var(--font-display);
		color: var(--navy);
		margin-bottom: 8px;
	}
	.success-p {
		font: 400 14.5px/1.6 var(--font-body);
		color: var(--text-soft);
		margin: 0 0 22px;
	}

	@media (max-width: 860px) {
		.contact {
			grid-template-columns: 1fr;
		}
		.contact-info {
			padding: 44px 22px;
		}
		.contact-h {
			font-size: 30px;
		}
		.contact-form-wrap {
			padding: 40px 22px;
		}
	}
</style>
