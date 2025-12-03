<script>
	export let title = '';
	export let description = '';
</script>

<div class="mb-8">
	<h1 class="text-3xl font-bold text-gray-900">{title}</h1>
	{#if description}
		<p class="mt-2 text-gray-600">{description}</p>
	{/if}
	{#if $$slots.actions}
		<div class="mt-4">
			<slot name="actions" />
		</div>
	{/if}
</div>
