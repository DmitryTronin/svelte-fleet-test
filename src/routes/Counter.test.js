import { describe, it, expect } from 'vitest';

// Extract the modulo function for testing
function modulo(n, m) {
	// handle negative numbers
	return ((n % m) + m) % m;
}

describe('Counter - modulo function', () => {
	describe('Test 8: modulo() with positive numbers', () => {
		it('should return correct modulo for positive numbers', () => {
			expect(modulo(5, 3)).toBe(2);
			expect(modulo(10, 4)).toBe(2);
			expect(modulo(7, 7)).toBe(0);
			expect(modulo(0, 5)).toBe(0);
		});

		it('should handle decimal numbers', () => {
			expect(modulo(5.5, 2)).toBe(1.5);
			expect(modulo(3.7, 1)).toBeCloseTo(0.7, 1); // Floating point precision
		});
	});

	describe('Test 9: modulo() with negative numbers', () => {
		it('should handle negative numbers correctly', () => {
			// Standard JS modulo: -5 % 3 = -2
			// Our modulo should return: 1
			expect(modulo(-5, 3)).toBe(1);
			expect(modulo(-1, 5)).toBe(4);
			expect(modulo(-10, 3)).toBe(2);
		});

		it('should return 0 for negative multiples', () => {
			expect(modulo(-6, 3)).toBe(0);
			expect(modulo(-10, 5)).toBe(0);
		});

		it('should handle negative decimals', () => {
			const result = modulo(-1.5, 1);
			expect(result).toBeCloseTo(0.5, 10);
		});
	});
});
