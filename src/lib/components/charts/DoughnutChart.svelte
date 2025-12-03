<script>
	import { onMount } from 'svelte';
	import { Chart, registerables } from 'chart.js';

	export let data = { labels: [], datasets: [] };
	export let options = {};

	let canvas;
	let chart;

	onMount(() => {
		Chart.register(...registerables);

		chart = new Chart(canvas, {
			type: 'doughnut',
			data,
			options: {
				responsive: true,
				maintainAspectRatio: true,
				...options
			}
		});

		return () => {
			if (chart) {
				chart.destroy();
			}
		};
	});

	$: if (chart) {
		chart.data = data;
		chart.update();
	}
</script>

<canvas bind:this={canvas}></canvas>
