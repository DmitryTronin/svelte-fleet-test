<script>
	import { slide } from 'svelte/transition';

	export let items = [];
	export let openIndex = null;

	function toggle(index) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<div class="space-y-2">
	{#each items as item, index}
		<div class="border border-gray-200 rounded-lg overflow-hidden">
			<button
				on:click={() => toggle(index)}
				class="w-full px-4 py-3 text-left bg-gray-50 hover:bg-gray-100 flex items-center justify-between transition-colors duration-150"
			>
				<span class="font-medium text-gray-900">{item.title}</span>
				<svg
					class="h-5 w-5 text-gray-500 transform transition-transform duration-200 {openIndex ===
					index
						? 'rotate-180'
						: ''}"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
				</svg>
			</button>

			{#if openIndex === index}
				<div transition:slide class="px-4 py-3 bg-white">
					{item.content}
				</div>
			{/if}
		</div>
	{/each}
</div>
