import { json } from '@sveltejs/kit';
import { getOrders } from '$lib/data/mock.js';

export async function GET({ url }) {
	const page = parseInt(url.searchParams.get('page') || '1');
	const limit = parseInt(url.searchParams.get('limit') || '10');
	const search = url.searchParams.get('search') || '';
	const status = url.searchParams.get('status') || '';
	const customerId = url.searchParams.get('customerId') || '';

	try {
		const result = await getOrders({ page, limit, search, status, customerId });
		return json(result);
	} catch (error) {
		return json({ error: error.message }, { status: 500 });
	}
}
