<script>
	export let columns = [];
	export let data = [];
	export let sortBy = '';
	export let sortOrder = 'asc';

	function handleSort(column) {
		if (column.sortable === false) return;
		if (sortBy === column.key) {
			sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
		} else {
			sortBy = column.key;
			sortOrder = 'asc';
		}
	}

	$: sortedData = [...data].sort((a, b) => {
		if (!sortBy) return 0;
		const aVal = a[sortBy];
		const bVal = b[sortBy];
		if (sortOrder === 'asc') {
			return aVal > bVal ? 1 : -1;
		} else {
			return aVal < bVal ? 1 : -1;
		}
	});
</script>

<div class="overflow-x-auto">
	<table class="min-w-full divide-y divide-gray-200">
		<thead class="bg-gray-50">
			<tr>
				{#each columns as column}
					<th
						scope="col"
						class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
						on:click={() => handleSort(column)}
					>
						<div class="flex items-center space-x-1">
							<span>{column.label}</span>
							{#if sortBy === column.key}
								<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									{#if sortOrder === 'asc'}
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M5 15l7-7 7 7"
										/>
									{:else}
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M19 9l-7 7-7-7"
										/>
									{/if}
								</svg>
							{/if}
						</div>
					</th>
				{/each}
			</tr>
		</thead>
		<tbody class="bg-white divide-y divide-gray-200">
			{#each sortedData as row, i (i)}
				<tr class="hover:bg-gray-50">
					{#each columns as column}
						<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
							{#if column.render}
								{@html column.render(row[column.key], row)}
							{:else}
								{row[column.key]}
							{/if}
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>
