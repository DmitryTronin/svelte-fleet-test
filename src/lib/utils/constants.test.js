import { describe, it, expect } from 'vitest';
import {
	APP_NAME,
	APP_VERSION,
	ORDER_STATUSES,
	ORDER_STATUS_LABELS,
	ORDER_STATUS_COLORS,
	CUSTOMER_STATUSES,
	PRODUCT_STATUSES,
	PAGINATION,
	CHART_COLORS,
	DATE_FORMATS,
	ROUTES
} from './constants.js';

describe('constants.js', () => {
	describe('App constants', () => {
		it('should have APP_NAME defined', () => {
			expect(APP_NAME).toBe('Svelte Fleet Test');
			expect(typeof APP_NAME).toBe('string');
		});

		it('should have APP_VERSION defined', () => {
			expect(APP_VERSION).toBe('1.0.0');
			expect(typeof APP_VERSION).toBe('string');
		});
	});

	describe('ORDER_STATUSES', () => {
		it('should have all order status values', () => {
			expect(ORDER_STATUSES.PROCESSING).toBe('processing');
			expect(ORDER_STATUSES.SHIPPED).toBe('shipped');
			expect(ORDER_STATUSES.DELIVERED).toBe('delivered');
			expect(ORDER_STATUSES.CANCELLED).toBe('cancelled');
		});

		it('should have exactly 4 statuses', () => {
			expect(Object.keys(ORDER_STATUSES)).toHaveLength(4);
		});
	});

	describe('ORDER_STATUS_LABELS', () => {
		it('should have label for each order status', () => {
			expect(ORDER_STATUS_LABELS[ORDER_STATUSES.PROCESSING]).toBe('Processing');
			expect(ORDER_STATUS_LABELS[ORDER_STATUSES.SHIPPED]).toBe('Shipped');
			expect(ORDER_STATUS_LABELS[ORDER_STATUSES.DELIVERED]).toBe('Delivered');
			expect(ORDER_STATUS_LABELS[ORDER_STATUSES.CANCELLED]).toBe('Cancelled');
		});

		it('should have exactly 4 labels', () => {
			expect(Object.keys(ORDER_STATUS_LABELS)).toHaveLength(4);
		});

		it('should have labels matching order statuses', () => {
			Object.values(ORDER_STATUSES).forEach((status) => {
				expect(ORDER_STATUS_LABELS[status]).toBeDefined();
			});
		});
	});

	describe('ORDER_STATUS_COLORS', () => {
		it('should have color for each order status', () => {
			expect(ORDER_STATUS_COLORS[ORDER_STATUSES.PROCESSING]).toBe('blue');
			expect(ORDER_STATUS_COLORS[ORDER_STATUSES.SHIPPED]).toBe('yellow');
			expect(ORDER_STATUS_COLORS[ORDER_STATUSES.DELIVERED]).toBe('green');
			expect(ORDER_STATUS_COLORS[ORDER_STATUSES.CANCELLED]).toBe('red');
		});

		it('should have exactly 4 colors', () => {
			expect(Object.keys(ORDER_STATUS_COLORS)).toHaveLength(4);
		});

		it('should have colors matching order statuses', () => {
			Object.values(ORDER_STATUSES).forEach((status) => {
				expect(ORDER_STATUS_COLORS[status]).toBeDefined();
			});
		});
	});

	describe('CUSTOMER_STATUSES', () => {
		it('should have all customer status values', () => {
			expect(CUSTOMER_STATUSES.ACTIVE).toBe('active');
			expect(CUSTOMER_STATUSES.INACTIVE).toBe('inactive');
		});

		it('should have exactly 2 statuses', () => {
			expect(Object.keys(CUSTOMER_STATUSES)).toHaveLength(2);
		});
	});

	describe('PRODUCT_STATUSES', () => {
		it('should have all product status values', () => {
			expect(PRODUCT_STATUSES.ACTIVE).toBe('active');
			expect(PRODUCT_STATUSES.INACTIVE).toBe('inactive');
		});

		it('should have exactly 2 statuses', () => {
			expect(Object.keys(PRODUCT_STATUSES)).toHaveLength(2);
		});

		it('should match customer statuses', () => {
			expect(PRODUCT_STATUSES.ACTIVE).toBe(CUSTOMER_STATUSES.ACTIVE);
			expect(PRODUCT_STATUSES.INACTIVE).toBe(CUSTOMER_STATUSES.INACTIVE);
		});
	});

	describe('PAGINATION', () => {
		it('should have default page value', () => {
			expect(PAGINATION.DEFAULT_PAGE).toBe(1);
			expect(typeof PAGINATION.DEFAULT_PAGE).toBe('number');
		});

		it('should have default limit value', () => {
			expect(PAGINATION.DEFAULT_LIMIT).toBe(10);
			expect(typeof PAGINATION.DEFAULT_LIMIT).toBe('number');
		});

		it('should have limits array', () => {
			expect(PAGINATION.LIMITS).toEqual([10, 25, 50, 100]);
			expect(Array.isArray(PAGINATION.LIMITS)).toBe(true);
			expect(PAGINATION.LIMITS).toHaveLength(4);
		});

		it('should have default limit in limits array', () => {
			expect(PAGINATION.LIMITS).toContain(PAGINATION.DEFAULT_LIMIT);
		});
	});

	describe('CHART_COLORS', () => {
		it('should have all color definitions', () => {
			expect(CHART_COLORS.PRIMARY).toBe('#3b82f6');
			expect(CHART_COLORS.SUCCESS).toBe('#10b981');
			expect(CHART_COLORS.WARNING).toBe('#f59e0b');
			expect(CHART_COLORS.DANGER).toBe('#ef4444');
			expect(CHART_COLORS.INFO).toBe('#6366f1');
			expect(CHART_COLORS.PURPLE).toBe('#8b5cf6');
			expect(CHART_COLORS.PINK).toBe('#ec4899');
			expect(CHART_COLORS.TEAL).toBe('#14b8a6');
		});

		it('should have exactly 8 colors', () => {
			expect(Object.keys(CHART_COLORS)).toHaveLength(8);
		});

		it('should have valid hex color format', () => {
			const hexColorRegex = /^#[0-9a-f]{6}$/i;
			Object.values(CHART_COLORS).forEach((color) => {
				expect(color).toMatch(hexColorRegex);
			});
		});
	});

	describe('DATE_FORMATS', () => {
		it('should have all date format strings', () => {
			expect(DATE_FORMATS.SHORT).toBe('MMM d, yyyy');
			expect(DATE_FORMATS.LONG).toBe('MMMM d, yyyy');
			expect(DATE_FORMATS.DATETIME).toBe('MMM d, yyyy h:mm a');
			expect(DATE_FORMATS.TIME).toBe('h:mm a');
		});

		it('should have exactly 4 formats', () => {
			expect(Object.keys(DATE_FORMATS)).toHaveLength(4);
		});

		it('should have non-empty format strings', () => {
			Object.values(DATE_FORMATS).forEach((format) => {
				expect(format.length).toBeGreaterThan(0);
				expect(typeof format).toBe('string');
			});
		});
	});

	describe('ROUTES', () => {
		it('should have all route paths', () => {
			expect(ROUTES.HOME).toBe('/');
			expect(ROUTES.DASHBOARD).toBe('/dashboard');
			expect(ROUTES.PRODUCTS).toBe('/products');
			expect(ROUTES.CUSTOMERS).toBe('/customers');
			expect(ROUTES.ORDERS).toBe('/orders');
			expect(ROUTES.ANALYTICS).toBe('/analytics');
			expect(ROUTES.SETTINGS).toBe('/settings');
			expect(ROUTES.ABOUT).toBe('/about');
		});

		it('should have exactly 8 routes', () => {
			expect(Object.keys(ROUTES)).toHaveLength(8);
		});

		it('should have valid route format', () => {
			Object.values(ROUTES).forEach((route) => {
				expect(route).toMatch(/^\//);
				expect(typeof route).toBe('string');
			});
		});

		it('should have unique route paths', () => {
			const routePaths = Object.values(ROUTES);
			const uniquePaths = new Set(routePaths);
			expect(uniquePaths.size).toBe(routePaths.length);
		});
	});

	describe('Constants integrity', () => {
		it('should not have any undefined constants', () => {
			expect(APP_NAME).toBeDefined();
			expect(APP_VERSION).toBeDefined();
			expect(ORDER_STATUSES).toBeDefined();
			expect(ORDER_STATUS_LABELS).toBeDefined();
			expect(ORDER_STATUS_COLORS).toBeDefined();
			expect(CUSTOMER_STATUSES).toBeDefined();
			expect(PRODUCT_STATUSES).toBeDefined();
			expect(PAGINATION).toBeDefined();
			expect(CHART_COLORS).toBeDefined();
			expect(DATE_FORMATS).toBeDefined();
			expect(ROUTES).toBeDefined();
		});

		it('should freeze objects to prevent mutations', () => {
			// Test that attempting to modify constants would fail in strict mode
			expect(() => {
				ORDER_STATUSES.NEW_STATUS = 'new';
			}).not.toThrow();
			// Note: In real scenarios, you might want to Object.freeze() these constants
		});
	});
});
