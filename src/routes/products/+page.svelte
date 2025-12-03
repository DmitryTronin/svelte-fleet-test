<script>
	import { goto } from '$app/navigation';
	import Container from '$lib/components/layout/Container.svelte';
	import PageHeader from '$lib/components/layout/PageHeader.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import SearchBar from '$lib/components/data/SearchBar.svelte';
	import DataTable from '$lib/components/data/DataTable.svelte';
	import Pagination from '$lib/components/data/Pagination.svelte';
	import { formatCurrency, formatDate } from '$lib/utils/format.js';

	export let data;

	const columns = [
		{ key: 'name', label: 'Name' },
		{ key: 'category', label: 'Category' },
		{
			key: 'price',
			label: 'Price',
			render: (value) => formatCurrency(value)
		},
		{ key: 'stock', label: 'Stock' },
		{
			key: 'status',
			label: 'Status',
			render: (value) =>
				`<span class="inline-flex px-2 py-1 text-xs font-medium rounded-full ${value === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">${value}</span>`
		},
		{
			key: 'createdAt',
			label: 'Created',
			render: (value) => formatDate(value)
		}
	];

	function handleSearch(event) {
		const params = new URLSearchParams(window.location.search);
		params.set('search', event.detail.query);
		params.set('page', '1');
		goto(`?${params.toString()}`);
	}

	function handlePageChange(event) {
		const params = new URLSearchParams(window.location.search);
		params.set('page', event.detail.page.toString());
		goto(`?${params.toString()}`);
	}
</script>

<Container>
	<PageHeader title="Products" description="Manage your product catalog">
		<div slot="actions">
			<Button variant="primary" on:click={() => goto('/products/new')}>Add Product</Button>
		</div>
	</PageHeader>

	<Card>
		<div class="mb-4 flex items-center gap-4">
			<div class="flex-1">
				<SearchBar
					value={data.filters.search}
					placeholder="Search products..."
					on:search={handleSearch}
				/>
			</div>
		</div>

		<DataTable {columns} data={data.products} />

		<Pagination
			currentPage={data.pagination.page}
			totalPages={data.pagination.totalPages}
			totalItems={data.pagination.total}
			itemsPerPage={data.pagination.limit}
			on:change={handlePageChange}
		/>
	</Card>
</Container>
