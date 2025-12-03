<script>
	export let variant = 'default'; // default, success, warning, danger, info
	export let size = 'md'; // sm, md, lg

	const variants = {
		default: 'bg-gray-100 text-gray-800',
		success: 'bg-green-100 text-green-800',
		warning: 'bg-yellow-100 text-yellow-800',
		danger: 'bg-red-100 text-red-800',
		info: 'bg-blue-100 text-blue-800',
		blue: 'bg-blue-100 text-blue-800',
		green: 'bg-green-100 text-green-800',
		yellow: 'bg-yellow-100 text-yellow-800',
		red: 'bg-red-100 text-red-800'
	};

	const sizes = {
		sm: 'px-2 py-0.5 text-xs',
		md: 'px-2.5 py-1 text-sm',
		lg: 'px-3 py-1.5 text-base'
	};

	const baseClasses = 'inline-flex items-center font-medium rounded-full';
</script>

<span class="{baseClasses} {variants[variant]} {sizes[size]}" {...$$restProps}>
	<slot />
</span>
