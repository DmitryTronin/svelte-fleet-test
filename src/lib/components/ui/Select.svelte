<script>
	export let value = '';
	export let options = [];
	export let placeholder = 'Select an option';
	export let disabled = false;
	export let error = '';
	export let id = '';

	const baseClasses =
		'w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150';
	const errorClasses = error
		? 'border-red-300 focus:ring-red-500 focus:border-red-500'
		: 'border-gray-300';
	const disabledClasses = disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white';
</script>

<select
	{id}
	{disabled}
	bind:value
	on:change
	on:blur
	class="{baseClasses} {errorClasses} {disabledClasses}"
	{...$$restProps}
>
	{#if placeholder}
		<option value="" disabled selected>{placeholder}</option>
	{/if}
	{#each options as option}
		<option value={option.value}>{option.label}</option>
	{/each}
</select>
