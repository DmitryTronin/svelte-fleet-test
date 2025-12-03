/**
 * Application-wide constants
 */

export const APP_NAME = 'Svelte Fleet Test';
export const APP_VERSION = '1.0.0';

export const ORDER_STATUSES = {
	PROCESSING: 'processing',
	SHIPPED: 'shipped',
	DELIVERED: 'delivered',
	CANCELLED: 'cancelled'
};

export const ORDER_STATUS_LABELS = {
	[ORDER_STATUSES.PROCESSING]: 'Processing',
	[ORDER_STATUSES.SHIPPED]: 'Shipped',
	[ORDER_STATUSES.DELIVERED]: 'Delivered',
	[ORDER_STATUSES.CANCELLED]: 'Cancelled'
};

export const ORDER_STATUS_COLORS = {
	[ORDER_STATUSES.PROCESSING]: 'blue',
	[ORDER_STATUSES.SHIPPED]: 'yellow',
	[ORDER_STATUSES.DELIVERED]: 'green',
	[ORDER_STATUSES.CANCELLED]: 'red'
};

export const CUSTOMER_STATUSES = {
	ACTIVE: 'active',
	INACTIVE: 'inactive'
};

export const PRODUCT_STATUSES = {
	ACTIVE: 'active',
	INACTIVE: 'inactive'
};

export const PAGINATION = {
	DEFAULT_PAGE: 1,
	DEFAULT_LIMIT: 10,
	LIMITS: [10, 25, 50, 100]
};

export const CHART_COLORS = {
	PRIMARY: '#3b82f6',
	SUCCESS: '#10b981',
	WARNING: '#f59e0b',
	DANGER: '#ef4444',
	INFO: '#6366f1',
	PURPLE: '#8b5cf6',
	PINK: '#ec4899',
	TEAL: '#14b8a6'
};

export const DATE_FORMATS = {
	SHORT: 'MMM d, yyyy',
	LONG: 'MMMM d, yyyy',
	DATETIME: 'MMM d, yyyy h:mm a',
	TIME: 'h:mm a'
};

export const ROUTES = {
	HOME: '/',
	DASHBOARD: '/dashboard',
	PRODUCTS: '/products',
	CUSTOMERS: '/customers',
	ORDERS: '/orders',
	ANALYTICS: '/analytics',
	SETTINGS: '/settings',
	ABOUT: '/about'
};
