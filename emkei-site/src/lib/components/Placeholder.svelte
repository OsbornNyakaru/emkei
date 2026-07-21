<script lang="ts">
	type Props = {
		label: string;
		height?: string;
		dark?: boolean;
		radius?: string;
		full?: boolean;
	};
	let { label, height = '260px', dark = false, radius = '0', full = false }: Props = $props();

	// deterministic node layout so SSR + client match
	const nodes = [
		[14, 30],
		[32, 62],
		[50, 24],
		[68, 58],
		[86, 34],
		[24, 82],
		[78, 84],
		[58, 78]
	];
	const links = [
		[0, 1],
		[1, 2],
		[2, 3],
		[3, 4],
		[1, 5],
		[3, 7],
		[7, 6],
		[5, 7]
	];
</script>

<div
	class="ph"
	class:dark
	class:full
	style="height:{full ? '100%' : height};border-radius:{radius}"
	role="img"
	aria-label="Placeholder image: {label}"
>
	<svg class="ph-motif" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
		{#each links as [a, b] (a + '-' + b)}
			<line
				x1={nodes[a][0]}
				y1={nodes[a][1]}
				x2={nodes[b][0]}
				y2={nodes[b][1]}
				class="ph-line"
			/>
		{/each}
		{#each nodes as [x, y], i (i)}
			<circle cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.6} class="ph-node" />
		{/each}
	</svg>
	<span class="ph-label">{label}</span>
</div>

<style>
	.ph {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		background: linear-gradient(135deg, #e2ebf5 0%, #cdd9e8 55%, #dbe4ef 100%);
	}
	.ph.dark {
		background: linear-gradient(140deg, #14304d 0%, #0c2038 60%, #102a47 100%);
	}
	.ph.full {
		width: 100%;
	}
	.ph-motif {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0.9;
	}
	.ph-line {
		stroke: rgba(18, 51, 90, 0.16);
		stroke-width: 0.5;
	}
	.ph.dark .ph-line {
		stroke: rgba(147, 193, 230, 0.22);
	}
	.ph-node {
		fill: rgba(18, 51, 90, 0.28);
	}
	.ph.dark .ph-node {
		fill: rgba(147, 193, 230, 0.5);
	}
	.ph-label {
		position: relative;
		z-index: 1;
		font:
			500 10px var(--font-mono);
		letter-spacing: 0.04em;
		color: rgba(18, 51, 90, 0.62);
		text-transform: uppercase;
		background: rgba(255, 255, 255, 0.72);
		padding: 5px 10px;
		border-radius: 4px;
		backdrop-filter: blur(2px);
	}
	.ph.dark .ph-label {
		color: rgba(255, 255, 255, 0.72);
		background: rgba(0, 0, 0, 0.28);
	}
</style>
