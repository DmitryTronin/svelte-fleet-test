<script>
	export let checked = false;
	export let disabled = false;
	export let label = '';
	export let id = '';

	const baseClasses =
		'h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 transition-colors duration-150';
	const disabledClasses = disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer';
</script>

<div class="flex items-center">
	<input
		{id}
		type="checkbox"
		{disabled}
		bind:checked
		on:change
		class="{baseClasses} {disabledClasses}"
		{...$$restProps}
	/>
	{#if label || $$slots.default}
		<label for={id} class="ml-2 text-sm text-gray-700 {disabledClasses}">
			{#if label}
				{label}
			{:else}
				<slot />
			{/if}
		</label>
	{/if}
</div>
