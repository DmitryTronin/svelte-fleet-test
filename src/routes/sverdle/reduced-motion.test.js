import { describe, it, expect, beforeEach, vi } from 'vitest';
import { get } from 'svelte/store';

describe('Reduced Motion Store', () => {
	describe('Test 10: Default value when media query not available', () => {
		it('should return false as default when not in browser environment', async () => {
			// Mock the browser environment check
			vi.mock('$app/environment', () => ({
				browser: false
			}));

			// Dynamically import after mocking
			const { reduced_motion } = await import('./reduced-motion.js');

			const value = get(reduced_motion);
			expect(value).toBe(false);
		});

		it('should initialize store as readable', async () => {
			vi.mock('$app/environment', () => ({
				browser: false
			}));

			const { reduced_motion } = await import('./reduced-motion.js');

			// Check that store has subscribe method (readable store)
			expect(typeof reduced_motion.subscribe).toBe('function');
		});
	});
});
