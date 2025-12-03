<script>
	import { createEventDispatcher } from 'svelte';
	import { debounce } from '$lib/utils/debounce.js';

	export let value = '';
	export let placeholder = 'Search...';
	export let delay = 300;

	const dispatch = createEventDispatcher();

	const debouncedSearch = debounce((val) => {
		dispatch('search', { query: val });
	}, delay);

	function handleInput(e) {
		value = e.target.value;
		debouncedSearch(value);
	}
</script>

<div class="relative">
	<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
		<svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
			/>
		</svg>
	</div>
	<input
		type="text"
		{placeholder}
		{value}
		on:input={handleInput}
		class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
	/>
</div>
