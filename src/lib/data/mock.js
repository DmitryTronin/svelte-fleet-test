import productsData from './products.json';
import customersData from './customers.json';
import ordersData from './orders.json';
import analyticsData from './analytics.json';

/**
 * Simulate API latency
 * @param {number} ms - Milliseconds to delay
 */
export async function delay(ms = 300) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Get filtered and paginated products
 * @param {Object} options - Filter options
 * @param {number} options.page - Page number (1-indexed)
 * @param {number} options.limit - Items per page
 * @param {string} options.search - Search query
 * @param {string} options.category - Filter by category
 * @param {string} options.status - Filter by status
 * @param {string} options.sortBy - Sort field
 * @param {string} options.sortOrder - Sort direction (asc/desc)
 */
export async function getProducts(options = {}) {
	await delay();

	const {
		page = 1,
		limit = 10,
		search = '',
		category = '',
		status = '',
		sortBy = 'createdAt',
		sortOrder = 'desc'
	} = options;

	let filtered = [...productsData];

	// Apply filters
	if (search) {
		const query = search.toLowerCase();
		filtered = filtered.filter(
			(p) =>
				p.name.toLowerCase().includes(query) ||
				p.description.toLowerCase().includes(query) ||
				p.sku.toLowerCase().includes(query)
		);
	}

	if (category) {
		filtered = filtered.filter((p) => p.category === category);
	}

	if (status) {
		filtered = filtered.filter((p) => p.status === status);
	}

	// Apply sorting
	filtered.sort((a, b) => {
		let aVal = a[sortBy];
		let bVal = b[sortBy];

		if (sortBy === 'price' || sortBy === 'stock') {
			aVal = Number(aVal);
			bVal = Number(bVal);
		}

		if (sortOrder === 'asc') {
			return aVal > bVal ? 1 : -1;
		} else {
			return aVal < bVal ? 1 : -1;
		}
	});

	// Apply pagination
	const total = filtered.length;
	const totalPages = Math.ceil(total / limit);
	const start = (page - 1) * limit;
	const end = start + limit;
	const items = filtered.slice(start, end);

	return {
		items,
		pagination: {
			page,
			limit,
			total,
			totalPages,
			hasNext: page < totalPages,
			hasPrev: page > 1
		}
	};
}

/**
 * Get a single product by ID
 * @param {string} id - Product ID
 */
export async function getProduct(id) {
	await delay();
	const product = productsData.find((p) => p.id === id);
	if (!product) {
		throw new Error(`Product not found: ${id}`);
	}
	return product;
}

/**
 * Get filtered and paginated customers
 * @param {Object} options - Filter options
 */
export async function getCustomers(options = {}) {
	await delay();

	const {
		page = 1,
		limit = 10,
		search = '',
		status = '',
		sortBy = 'joinedAt',
		sortOrder = 'desc'
	} = options;

	let filtered = [...customersData];

	// Apply filters
	if (search) {
		const query = search.toLowerCase();
		filtered = filtered.filter(
			(c) =>
				c.firstName.toLowerCase().includes(query) ||
				c.lastName.toLowerCase().includes(query) ||
				c.email.toLowerCase().includes(query)
		);
	}

	if (status) {
		filtered = filtered.filter((c) => c.status === status);
	}

	// Apply sorting
	filtered.sort((a, b) => {
		let aVal = a[sortBy];
		let bVal = b[sortBy];

		if (sortBy === 'totalOrders' || sortBy === 'totalSpent') {
			aVal = Number(aVal);
			bVal = Number(bVal);
		}

		if (sortOrder === 'asc') {
			return aVal > bVal ? 1 : -1;
		} else {
			return aVal < bVal ? 1 : -1;
		}
	});

	// Apply pagination
	const total = filtered.length;
	const totalPages = Math.ceil(total / limit);
	const start = (page - 1) * limit;
	const end = start + limit;
	const items = filtered.slice(start, end);

	return {
		items,
		pagination: {
			page,
			limit,
			total,
			totalPages,
			hasNext: page < totalPages,
			hasPrev: page > 1
		}
	};
}

/**
 * Get a single customer by ID
 * @param {string} id - Customer ID
 */
export async function getCustomer(id) {
	await delay();
	const customer = customersData.find((c) => c.id === id);
	if (!customer) {
		throw new Error(`Customer not found: ${id}`);
	}
	return customer;
}

/**
 * Get filtered and paginated orders
 * @param {Object} options - Filter options
 */
export async function getOrders(options = {}) {
	await delay();

	const {
		page = 1,
		limit = 10,
		search = '',
		status = '',
		customerId = '',
		sortBy = 'createdAt',
		sortOrder = 'desc'
	} = options;

	let filtered = [...ordersData];

	// Apply filters
	if (search) {
		const query = search.toLowerCase();
		filtered = filtered.filter((o) => o.orderNumber.toLowerCase().includes(query));
	}

	if (status) {
		filtered = filtered.filter((o) => o.status === status);
	}

	if (customerId) {
		filtered = filtered.filter((o) => o.customerId === customerId);
	}

	// Apply sorting
	filtered.sort((a, b) => {
		let aVal = a[sortBy];
		let bVal = b[sortBy];

		if (sortBy === 'total') {
			aVal = Number(aVal);
			bVal = Number(bVal);
		}

		if (sortOrder === 'asc') {
			return aVal > bVal ? 1 : -1;
		} else {
			return aVal < bVal ? 1 : -1;
		}
	});

	// Apply pagination
	const total = filtered.length;
	const totalPages = Math.ceil(total / limit);
	const start = (page - 1) * limit;
	const end = start + limit;
	const items = filtered.slice(start, end);

	return {
		items,
		pagination: {
			page,
			limit,
			total,
			totalPages,
			hasNext: page < totalPages,
			hasPrev: page > 1
		}
	};
}

/**
 * Get a single order by ID
 * @param {string} id - Order ID
 */
export async function getOrder(id) {
	await delay();
	const order = ordersData.find((o) => o.id === id);
	if (!order) {
		throw new Error(`Order not found: ${id}`);
	}
	return order;
}

/**
 * Get analytics data
 * @param {Object} options - Filter options
 * @param {string} options.dateRange - Date range filter (e.g., '30d', '90d', '12m')
 */
export async function getAnalytics(options = {}) {
	await delay();
	const { dateRange = '30d' } = options;

	// Return full analytics data (in a real app, this would be filtered by date range)
	return analyticsData;
}

/**
 * Get all unique categories from products
 */
export function getCategories() {
	const categories = [...new Set(productsData.map((p) => p.category))];
	return categories.sort();
}

/**
 * Get all unique order statuses
 */
export function getOrderStatuses() {
	return ['processing', 'shipped', 'delivered', 'cancelled'];
}

/**
 * Get customer statuses
 */
export function getCustomerStatuses() {
	return ['active', 'inactive'];
}
