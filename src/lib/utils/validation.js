import { z } from 'zod';

/**
 * Product validation schema
 */
export const productSchema = z.object({
	name: z.string().min(3, 'Name must be at least 3 characters').max(100, 'Name is too long'),
	category: z.string().min(1, 'Category is required'),
	price: z.number().min(0, 'Price must be positive').max(999999, 'Price is too high'),
	stock: z.number().int().min(0, 'Stock must be positive'),
	sku: z.string().min(3, 'SKU must be at least 3 characters').max(50, 'SKU is too long'),
	description: z
		.string()
		.min(10, 'Description must be at least 10 characters')
		.max(500, 'Description is too long'),
	status: z.enum(['active', 'inactive'], {
		errorMap: () => ({ message: 'Status must be active or inactive' })
	})
});

/**
 * Customer validation schema
 */
export const customerSchema = z.object({
	firstName: z
		.string()
		.min(2, 'First name must be at least 2 characters')
		.max(50, 'First name is too long'),
	lastName: z
		.string()
		.min(2, 'Last name must be at least 2 characters')
		.max(50, 'Last name is too long'),
	email: z.string().email('Invalid email address'),
	phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number'),
	address: z.object({
		street: z.string().min(5, 'Street address is required'),
		city: z.string().min(2, 'City is required'),
		state: z.string().length(2, 'State must be 2 characters'),
		zip: z.string().regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code')
	})
});

/**
 * Order validation schema
 */
export const orderSchema = z.object({
	customerId: z.string().min(1, 'Customer is required'),
	items: z
		.array(
			z.object({
				productId: z.string().min(1, 'Product is required'),
				quantity: z.number().int().min(1, 'Quantity must be at least 1'),
				price: z.number().min(0, 'Price must be positive')
			})
		)
		.min(1, 'At least one item is required'),
	status: z.enum(['processing', 'shipped', 'delivered', 'cancelled'])
});

/**
 * Settings validation schema
 */
export const settingsSchema = z.object({
	companyName: z.string().min(2, 'Company name must be at least 2 characters').optional(),
	email: z.string().email('Invalid email address'),
	notifications: z.object({
		emailNotifications: z.boolean(),
		orderUpdates: z.boolean(),
		newsletter: z.boolean()
	}),
	theme: z.enum(['light', 'dark', 'auto']).optional()
});

/**
 * Profile validation schema
 */
export const profileSchema = z.object({
	firstName: z
		.string()
		.min(2, 'First name must be at least 2 characters')
		.max(50, 'First name is too long'),
	lastName: z
		.string()
		.min(2, 'Last name must be at least 2 characters')
		.max(50, 'Last name is too long'),
	email: z.string().email('Invalid email address'),
	bio: z.string().max(500, 'Bio is too long').optional(),
	website: z.string().url('Invalid URL').optional().or(z.literal(''))
});

/**
 * Search validation schema
 */
export const searchSchema = z.object({
	query: z.string().min(1, 'Search query is required').max(100, 'Query is too long'),
	category: z.string().optional(),
	minPrice: z.number().min(0).optional(),
	maxPrice: z.number().min(0).optional()
});

/**
 * Pagination validation schema
 */
export const paginationSchema = z.object({
	page: z.number().int().min(1, 'Page must be at least 1'),
	limit: z.number().int().min(1).max(100, 'Limit must be between 1 and 100')
});

/**
 * Validate data against a schema
 * @param {z.ZodSchema} schema - Zod schema
 * @param {any} data - Data to validate
 * @returns {Object} - { success: boolean, data?: any, errors?: Object }
 */
export function validate(schema, data) {
	try {
		const validData = schema.parse(data);
		return { success: true, data: validData };
	} catch (error) {
		if (error instanceof z.ZodError) {
			const errors = {};
			error.errors.forEach((err) => {
				const path = err.path.join('.');
				errors[path] = err.message;
			});
			return { success: false, errors };
		}
		return { success: false, errors: { _form: 'Validation failed' } };
	}
}

/**
 * Validate field value
 * @param {z.ZodSchema} schema - Zod schema
 * @param {string} field - Field name
 * @param {any} value - Field value
 * @returns {string|null} - Error message or null
 */
export function validateField(schema, field, value) {
	try {
		const fieldSchema = schema.shape[field];
		if (fieldSchema) {
			fieldSchema.parse(value);
		}
		return null;
	} catch (error) {
		if (error instanceof z.ZodError) {
			return error.errors[0]?.message || 'Invalid value';
		}
		return 'Validation failed';
	}
}
