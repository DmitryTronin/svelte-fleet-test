<script>
	export let value = '';
	export let placeholder = '';
	export let disabled = false;
	export let error = '';
	export let rows = 4;
	export let maxLength = null;
	export let id = '';

	const baseClasses =
		'w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150 resize-vertical';
	const errorClasses = error
		? 'border-red-300 focus:ring-red-500 focus:border-red-500'
		: 'border-gray-300';
	const disabledClasses = disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white';

	$: characterCount = value ? value.length : 0;
</script>

<div class="relative">
	<textarea
		{id}
		{placeholder}
		{disabled}
		{rows}
		maxlength={maxLength}
		bind:value
		on:input
		on:change
		on:blur
		class="{baseClasses} {errorClasses} {disabledClasses}"
		{...$$restProps}
	></textarea>
	{#if maxLength}
		<div class="text-sm text-gray-500 mt-1 text-right">
			{characterCount} / {maxLength}
		</div>
	{/if}
</div>
