import { json } from '@sveltejs/kit';
import { getCustomers } from '$lib/data/mock.js';

export async function GET({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const limit = parseInt(url.searchParams.get('limit') || '10');
	const search = url.searchParams.get('search') || '';
	const status = url.searchParams.get('status') || '';

	try {
		const result = await getCustomers({ page, limit, search, status });
		return json(result);
	} catch (error) {
		return json({ error: error.message }, { status: 500 });
	}
}
