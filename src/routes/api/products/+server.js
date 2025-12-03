import { json } from '@sveltejs/kit';
import { getProducts } from '$lib/data/mock.js';

export async function GET({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const limit = parseInt(url.searchParams.get('limit') || '10');
	const search = url.searchParams.get('search') || '';
	const category = url.searchParams.get('category') || '';
	const status = url.searchParams.get('status') || '';

	try {
		const result = await getProducts({ page, limit, search, category, status });
		return json(result);
	} catch (error) {
		return json({ error: error.message }, { status: 500 });
	}
}
