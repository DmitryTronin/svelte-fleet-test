<script>
	export let tabs = [];
	export let activeTab = 0;

	function selectTab(index) {
		activeTab = index;
	}
</script>

<div class="w-full">
	<div class="border-b border-gray-200">
		<nav class="-mb-px flex space-x-8" aria-label="Tabs">
			{#each tabs as tab, index}
				<button
					on:click={() => selectTab(index)}
					class="whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-150 {activeTab ===
					index
						? 'border-blue-500 text-blue-600'
						: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}"
				>
					{tab.label}
				</button>
			{/each}
		</nav>
	</div>

	<div class="py-4">
		<slot name="panel-{activeTab}" />
	</div>
</div>
