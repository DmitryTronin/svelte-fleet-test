<script>
	import { toast } from '$lib/stores/toast.js';
	import { fly } from 'svelte/transition';

	const typeStyles = {
		success: 'bg-green-500',
		error: 'bg-red-500',
		warning: 'bg-yellow-500',
		info: 'bg-blue-500'
	};
</script>

<div class="fixed bottom-4 right-4 z-50 space-y-2">
	{#each $toast as item (item.id)}
		<div
			transition:fly={{ y: 50, duration: 300 }}
			class="flex items-center {typeStyles[
				item.type
			]} text-white px-6 py-4 rounded-lg shadow-lg min-w-72 max-w-md"
		>
			<div class="flex-1">{item.message}</div>
			<button
				on:click={() => toast.remove(item.id)}
				class="ml-4 flex-shrink-0 inline-flex text-white hover:text-gray-200 focus:outline-none"
			>
				<svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
					<path
						fill-rule="evenodd"
						d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
						clip-rule="evenodd"
					/>
				</svg>
			</button>
		</div>
	{/each}
</div>
