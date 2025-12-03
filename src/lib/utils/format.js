import { format, formatDistanceToNow, parseISO } from 'date-fns';

/**
 * Format currency value
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, currency = 'USD') {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency
	}).format(amount);
}

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} formatStr - Date format string (default: 'MMM d, yyyy')
 * @returns {string} Formatted date string
 */
export function formatDate(date, formatStr = 'MMM d, yyyy') {
	if (!date) return '';
	const dateObj = typeof date === 'string' ? parseISO(date) : date;
	return format(dateObj, formatStr);
}

/**
 * Format date and time to readable string
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted datetime string
 */
export function formatDateTime(date) {
	return formatDate(date, 'MMM d, yyyy h:mm a');
}

/**
 * Format date to relative time (e.g., "2 days ago")
 * @param {string|Date} date - Date to format
 * @returns {string} Relative time string
 */
export function formatRelativeTime(date) {
	if (!date) return '';
	const dateObj = typeof date === 'string' ? parseISO(date) : date;
	return formatDistanceToNow(dateObj, { addSuffix: true });
}

/**
 * Format number with thousands separator
 * @param {number} num - Number to format
 * @param {number} decimals - Number of decimal places (default: 0)
 * @returns {string} Formatted number string
 */
export function formatNumber(num, decimals = 0) {
	return new Intl.NumberFormat('en-US', {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals
	}).format(num);
}

/**
 * Format percentage
 * @param {number} value - Value to format (0-100)
 * @param {number} decimals - Number of decimal places (default: 1)
 * @returns {string} Formatted percentage string
 */
export function formatPercentage(value, decimals = 1) {
	return `${formatNumber(value, decimals)}%`;
}

/**
 * Format file size in bytes to human-readable string
 * @param {number} bytes - Number of bytes
 * @returns {string} Formatted file size
 */
export function formatFileSize(bytes) {
	if (bytes === 0) return '0 Bytes';

	const k = 1024;
	const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
	const i = Math.floor(Math.log(bytes) / Math.log(k));

	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export function truncate(text, maxLength = 50) {
	if (!text || text.length <= maxLength) return text;
	return `${text.slice(0, maxLength)}...`;
}

/**
 * Format phone number
 * @param {string} phone - Phone number
 * @returns {string} Formatted phone number
 */
export function formatPhone(phone) {
	if (!phone) return '';
	const cleaned = phone.replace(/\D/g, '');
	const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{4})$/);
	if (match) {
		return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}`;
	}
	return phone;
}

/**
 * Format status badge text
 * @param {string} status - Status string
 * @returns {string} Formatted status
 */
export function formatStatus(status) {
	if (!status) return '';
	return status
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}
