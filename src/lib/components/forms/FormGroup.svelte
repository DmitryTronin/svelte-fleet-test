<script>
	export let title = '';
	export let description = '';
</script>

<div class="mb-6">
	{#if title}
		<h3 class="text-lg font-medium text-gray-900 mb-1">{title}</h3>
	{/if}
	{#if description}
		<p class="text-sm text-gray-500 mb-4">{description}</p>
	{/if}
	<div class="space-y-4">
		<slot />
	</div>
</div>
