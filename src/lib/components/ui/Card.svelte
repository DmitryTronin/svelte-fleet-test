<script>
	export let padding = true;
	export let hover = false;

	const baseClasses = 'bg-white rounded-lg shadow-md';
	const paddingClass = padding ? 'p-6' : '';
	const hoverClass = hover ? 'hover:shadow-lg transition-shadow duration-200' : '';
</script>

<div class="{baseClasses} {paddingClass} {hoverClass}" {...$$restProps}>
	{#if $$slots.header}
		<div class="border-b border-gray-200 pb-4 mb-4">
			<slot name="header" />
		</div>
	{/if}

	<div class:p-6={!padding && ($$slots.header || $$slots.footer)}>
		<slot />
	</div>

	{#if $$slots.footer}
		<div class="border-t border-gray-200 pt-4 mt-4">
			<slot name="footer" />
		</div>
	{/if}
</div>
