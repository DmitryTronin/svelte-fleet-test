import { getProducts, getCategories } from '$lib/data/mock.js';

export async function load({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const limit = parseInt(url.searchParams.get('limit') || '10');
	const search = url.searchParams.get('search') || '';
	const category = url.searchParams.get('category') || '';

	const result = await getProducts({ page, limit, search, category });
	const categories = getCategories();

	return {
		products: result.items,
		pagination: result.pagination,
		categories,
		filters: { search, category }
	};
}
