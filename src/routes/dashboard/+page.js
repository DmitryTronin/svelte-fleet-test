import { getAnalytics, getProducts, getOrders } from '$lib/data/mock.js';

export async function load() {
	const [analytics, productsResult, ordersResult] = await Promise.all([
		getAnalytics(),
		getProducts({ limit: 5 }),
		getOrders({ limit: 5 })
	]);

	return {
		analytics,
		recentProducts: productsResult.items,
		recentOrders: ordersResult.items
	};
}
