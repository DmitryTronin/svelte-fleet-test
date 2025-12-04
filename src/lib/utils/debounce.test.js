import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { debounce, throttle } from './debounce.js';

describe('debounce.js', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	describe('debounce', () => {
		it('should delay function execution', () => {
			const mockFn = vi.fn();
			const debouncedFn = debounce(mockFn, 300);

			debouncedFn();
			expect(mockFn).not.toHaveBeenCalled();

			vi.advanceTimersByTime(300);
			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should only call function once after multiple rapid calls', () => {
			const mockFn = vi.fn();
			const debouncedFn = debounce(mockFn, 300);

			debouncedFn();
			debouncedFn();
			debouncedFn();
			debouncedFn();
			debouncedFn();

			expect(mockFn).not.toHaveBeenCalled();

			vi.advanceTimersByTime(300);
			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should reset timer on each call', () => {
			const mockFn = vi.fn();
			const debouncedFn = debounce(mockFn, 300);

			debouncedFn();
			vi.advanceTimersByTime(200);

			debouncedFn();
			vi.advanceTimersByTime(200);
			expect(mockFn).not.toHaveBeenCalled();

			vi.advanceTimersByTime(100);
			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should pass arguments to debounced function', () => {
			const mockFn = vi.fn();
			const debouncedFn = debounce(mockFn, 300);

			debouncedFn('arg1', 'arg2', 42);
			vi.advanceTimersByTime(300);

			expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2', 42);
		});

		it('should use last call arguments when multiple calls are made', () => {
			const mockFn = vi.fn();
			const debouncedFn = debounce(mockFn, 300);

			debouncedFn('first');
			debouncedFn('second');
			debouncedFn('third');

			vi.advanceTimersByTime(300);
			expect(mockFn).toHaveBeenCalledWith('third');
			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should use default wait time of 300ms', () => {
			const mockFn = vi.fn();
			const debouncedFn = debounce(mockFn);

			debouncedFn();
			vi.advanceTimersByTime(299);
			expect(mockFn).not.toHaveBeenCalled();

			vi.advanceTimersByTime(1);
			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should support custom wait times', () => {
			const mockFn = vi.fn();
			const debouncedFn = debounce(mockFn, 500);

			debouncedFn();
			vi.advanceTimersByTime(499);
			expect(mockFn).not.toHaveBeenCalled();

			vi.advanceTimersByTime(1);
			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should handle multiple debounced functions independently', () => {
			const mockFn1 = vi.fn();
			const mockFn2 = vi.fn();
			const debouncedFn1 = debounce(mockFn1, 300);
			const debouncedFn2 = debounce(mockFn2, 500);

			debouncedFn1();
			debouncedFn2();

			vi.advanceTimersByTime(300);
			expect(mockFn1).toHaveBeenCalledTimes(1);
			expect(mockFn2).not.toHaveBeenCalled();

			vi.advanceTimersByTime(200);
			expect(mockFn2).toHaveBeenCalledTimes(1);
		});
	});

	describe('throttle', () => {
		it('should call function immediately on first call', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn, 300);

			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should prevent calls within throttle limit', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn, 300);

			throttledFn();
			throttledFn();
			throttledFn();

			expect(mockFn).toHaveBeenCalledTimes(1);
		});

		it('should allow call after throttle limit expires', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn, 300);

			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(1);

			vi.advanceTimersByTime(300);

			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(2);
		});

		it('should pass arguments to throttled function', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn, 300);

			throttledFn('arg1', 'arg2', 42);
			expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2', 42);
		});

		it('should use first call arguments within throttle window', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn, 300);

			throttledFn('first');
			throttledFn('second');
			throttledFn('third');

			expect(mockFn).toHaveBeenCalledTimes(1);
			expect(mockFn).toHaveBeenCalledWith('first');
		});

		it('should use default limit of 300ms', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn);

			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(1);

			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(1);

			vi.advanceTimersByTime(300);
			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(2);
		});

		it('should support custom limit times', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn, 500);

			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(1);

			vi.advanceTimersByTime(499);
			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(1);

			vi.advanceTimersByTime(1);
			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(2);
		});

		it('should handle multiple throttled functions independently', () => {
			const mockFn1 = vi.fn();
			const mockFn2 = vi.fn();
			const throttledFn1 = throttle(mockFn1, 300);
			const throttledFn2 = throttle(mockFn2, 500);

			throttledFn1();
			throttledFn2();
			expect(mockFn1).toHaveBeenCalledTimes(1);
			expect(mockFn2).toHaveBeenCalledTimes(1);

			throttledFn1();
			throttledFn2();
			expect(mockFn1).toHaveBeenCalledTimes(1);
			expect(mockFn2).toHaveBeenCalledTimes(1);

			vi.advanceTimersByTime(300);
			throttledFn1();
			expect(mockFn1).toHaveBeenCalledTimes(2);
			expect(mockFn2).toHaveBeenCalledTimes(1);

			vi.advanceTimersByTime(200);
			throttledFn2();
			expect(mockFn2).toHaveBeenCalledTimes(2);
		});

		it('should allow multiple calls after multiple throttle periods', () => {
			const mockFn = vi.fn();
			const throttledFn = throttle(mockFn, 100);

			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(1);

			vi.advanceTimersByTime(100);
			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(2);

			vi.advanceTimersByTime(100);
			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(3);

			vi.advanceTimersByTime(100);
			throttledFn();
			expect(mockFn).toHaveBeenCalledTimes(4);
		});
	});
});
