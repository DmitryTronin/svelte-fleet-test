<script>
	export let cols = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'; // Tailwind grid columns classes
	export let gap = 'gap-6';
</script>

<div class="grid {cols} {gap}">
	<slot />
</div>
