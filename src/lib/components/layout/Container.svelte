<script>
	export let maxWidth = 'max-w-7xl'; // max-w-sm, max-w-md, max-w-lg, max-w-xl, max-w-2xl, max-w-4xl, max-w-7xl, max-w-full
	export let padding = true;

	const paddingClass = padding ? 'px-4 sm:px-6 lg:px-8' : '';
</script>

<div class="mx-auto {maxWidth} {paddingClass}">
	<slot />
</div>