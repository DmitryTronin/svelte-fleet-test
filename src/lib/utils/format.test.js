import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
	formatCurrency,
	formatDate,
	formatDateTime,
	formatRelativeTime,
	formatNumber,
	formatPercentage,
	formatFileSize,
	truncate,
	formatPhone,
	formatStatus
} from './format.js';

describe('format.js', () => {
	describe('formatCurrency', () => {
		it('should format USD currency by default', () => {
			expect(formatCurrency(1234.56)).toBe('$1,234.56');
			expect(formatCurrency(0)).toBe('$0.00');
			expect(formatCurrency(999999.99)).toBe('$999,999.99');
		});

		it('should format different currencies', () => {
			expect(formatCurrency(1234.56, 'EUR')).toBe('€1,234.56');
			expect(formatCurrency(1234.56, 'GBP')).toBe('£1,234.56');
			expect(formatCurrency(1234.56, 'JPY')).toBe('¥1,235');
		});

		it('should handle negative amounts', () => {
			expect(formatCurrency(-100)).toBe('-$100.00');
		});

		it('should handle very large numbers', () => {
			expect(formatCurrency(1000000000)).toBe('$1,000,000,000.00');
		});
	});

	describe('formatDate', () => {
		it('should format date with default format', () => {
			const date = new Date('2024-01-15T12:00:00Z');
			const result = formatDate(date);
			expect(result).toBe('Jan 15, 2024');
		});

		it('should format ISO string dates', () => {
			const result = formatDate('2024-01-15');
			expect(result).toBe('Jan 15, 2024');
		});

		it('should format with custom format string', () => {
			const date = new Date('2024-01-15T12:00:00Z');
			expect(formatDate(date, 'yyyy-MM-dd')).toBe('2024-01-15');
			expect(formatDate(date, 'MMMM d, yyyy')).toBe('January 15, 2024');
		});

		it('should return empty string for null or undefined', () => {
			expect(formatDate(null)).toBe('');
			expect(formatDate(undefined)).toBe('');
		});

		it('should handle empty string', () => {
			expect(formatDate('')).toBe('');
		});
	});

	describe('formatDateTime', () => {
		it('should format date and time', () => {
			const date = new Date('2024-01-15T14:30:00Z');
			const result = formatDateTime(date);
			// Result will vary by timezone, so just check it contains expected parts
			expect(result).toMatch(/Jan 15, 2024/);
			expect(result).toMatch(/\d{1,2}:\d{2} [AP]M/);
		});

		it('should handle ISO string dates', () => {
			const result = formatDateTime('2024-01-15T14:30:00Z');
			expect(result).toMatch(/Jan 15, 2024/);
		});
	});

	describe('formatRelativeTime', () => {
		beforeEach(() => {
			// Mock current time for consistent tests
			vi.useFakeTimers();
			vi.setSystemTime(new Date('2024-01-15T12:00:00Z'));
		});

		afterEach(() => {
			vi.useRealTimers();
		});

		it('should format recent dates as relative time', () => {
			const twoHoursAgo = new Date('2024-01-15T10:00:00Z');
			expect(formatRelativeTime(twoHoursAgo)).toBe('about 2 hours ago');
		});

		it('should format dates from days ago', () => {
			const threeDaysAgo = new Date('2024-01-12T12:00:00Z');
			expect(formatRelativeTime(threeDaysAgo)).toBe('3 days ago');
		});

		it('should handle ISO string dates', () => {
			const result = formatRelativeTime('2024-01-14T12:00:00Z');
			expect(result).toBe('1 day ago');
		});

		it('should return empty string for null or undefined', () => {
			expect(formatRelativeTime(null)).toBe('');
			expect(formatRelativeTime(undefined)).toBe('');
		});
	});

	describe('formatNumber', () => {
		it('should format numbers with default (no decimals)', () => {
			expect(formatNumber(1234)).toBe('1,234');
			expect(formatNumber(1234567)).toBe('1,234,567');
			expect(formatNumber(0)).toBe('0');
		});

		it('should format numbers with specified decimals', () => {
			expect(formatNumber(1234.5, 2)).toBe('1,234.50');
			expect(formatNumber(1234.567, 2)).toBe('1,234.57');
			expect(formatNumber(1234, 3)).toBe('1,234.000');
		});

		it('should handle negative numbers', () => {
			expect(formatNumber(-1234)).toBe('-1,234');
			expect(formatNumber(-1234.56, 2)).toBe('-1,234.56');
		});

		it('should handle very small numbers', () => {
			expect(formatNumber(0.123, 3)).toBe('0.123');
		});
	});

	describe('formatPercentage', () => {
		it('should format percentage with default 1 decimal', () => {
			expect(formatPercentage(75.5)).toBe('75.5%');
			expect(formatPercentage(100)).toBe('100.0%');
			expect(formatPercentage(0)).toBe('0.0%');
		});

		it('should format percentage with specified decimals', () => {
			expect(formatPercentage(75.5, 0)).toBe('76%');
			expect(formatPercentage(75.555, 2)).toBe('75.56%');
			expect(formatPercentage(33.333, 3)).toBe('33.333%');
		});

		it('should handle negative percentages', () => {
			expect(formatPercentage(-5.5)).toBe('-5.5%');
		});
	});

	describe('formatFileSize', () => {
		it('should format bytes', () => {
			expect(formatFileSize(0)).toBe('0 Bytes');
			expect(formatFileSize(500)).toBe('500 Bytes');
			expect(formatFileSize(1023)).toBe('1023 Bytes');
		});

		it('should format kilobytes', () => {
			expect(formatFileSize(1024)).toBe('1 KB');
			expect(formatFileSize(1536)).toBe('1.5 KB');
			expect(formatFileSize(10240)).toBe('10 KB');
		});

		it('should format megabytes', () => {
			expect(formatFileSize(1048576)).toBe('1 MB');
			expect(formatFileSize(5242880)).toBe('5 MB');
			expect(formatFileSize(1572864)).toBe('1.5 MB');
		});

		it('should format gigabytes', () => {
			expect(formatFileSize(1073741824)).toBe('1 GB');
			expect(formatFileSize(5368709120)).toBe('5 GB');
		});

		it('should format terabytes', () => {
			expect(formatFileSize(1099511627776)).toBe('1 TB');
			expect(formatFileSize(5497558138880)).toBe('5 TB');
		});
	});

	describe('truncate', () => {
		it('should truncate text exceeding max length', () => {
			expect(truncate('This is a very long text that needs to be truncated', 20)).toBe(
				'This is a very long ...'
			);
		});

		it('should not truncate text within max length', () => {
			expect(truncate('Short text', 20)).toBe('Short text');
			expect(truncate('Exactly twenty chars', 20)).toBe('Exactly twenty chars');
		});

		it('should use default max length of 50', () => {
			const longText = 'a'.repeat(60);
			const result = truncate(longText);
			expect(result).toBe('a'.repeat(50) + '...');
		});

		it('should handle null and undefined', () => {
			expect(truncate(null)).toBeNull();
			expect(truncate(undefined)).toBeUndefined();
		});

		it('should handle empty string', () => {
			expect(truncate('')).toBe('');
		});
	});

	describe('formatPhone', () => {
		it('should format 11-digit phone number with country code', () => {
			expect(formatPhone('14155551234')).toBe('+1 (415) 555-1234');
			expect(formatPhone('19876543210')).toBe('+1 (987) 654-3210');
		});

		it('should handle phone numbers with various formatting', () => {
			expect(formatPhone('1-415-555-1234')).toBe('+1 (415) 555-1234');
			expect(formatPhone('(1) 415 555 1234')).toBe('+1 (415) 555-1234');
			expect(formatPhone('+1 415-555-1234')).toBe('+1 (415) 555-1234');
		});

		it('should return original if not matching expected format', () => {
			expect(formatPhone('123')).toBe('123');
			expect(formatPhone('555-1234')).toBe('555-1234');
			expect(formatPhone('abcd')).toBe('abcd');
		});

		it('should return empty string for null or undefined', () => {
			expect(formatPhone(null)).toBe('');
			expect(formatPhone(undefined)).toBe('');
			expect(formatPhone('')).toBe('');
		});
	});

	describe('formatStatus', () => {
		it('should format snake_case status to Title Case', () => {
			expect(formatStatus('active')).toBe('Active');
			expect(formatStatus('processing')).toBe('Processing');
			expect(formatStatus('in_progress')).toBe('In Progress');
			expect(formatStatus('order_shipped')).toBe('Order Shipped');
		});

		it('should handle single word status', () => {
			expect(formatStatus('pending')).toBe('Pending');
			expect(formatStatus('cancelled')).toBe('Cancelled');
		});

		it('should handle multiple underscores', () => {
			expect(formatStatus('order_ready_for_pickup')).toBe('Order Ready For Pickup');
		});

		it('should return empty string for null or undefined', () => {
			expect(formatStatus(null)).toBe('');
			expect(formatStatus(undefined)).toBe('');
			expect(formatStatus('')).toBe('');
		});
	});
});
