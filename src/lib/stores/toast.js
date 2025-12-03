import { writable } from 'svelte/store';

/**
 * Toast notification store
 */
function createToastStore() {
	const { subscribe, update } = writable([]);

	let nextId = 1;

	return {
		subscribe,
		/**
		 * Add a toast notification
		 * @param {Object} toast - Toast configuration
		 * @param {string} toast.message - Toast message
		 * @param {string} toast.type - Toast type (success, error, warning, info)
		 * @param {number} toast.duration - Duration in milliseconds (default: 3000)
		 */
		add: (toast) => {
			const id = nextId++;
			const newToast = {
				id,
				message: toast.message,
				type: toast.type || 'info',
				duration: toast.duration || 3000
			};

			update((toasts) => [...toasts, newToast]);

			if (newToast.duration > 0) {
				setTimeout(() => {
					update((toasts) => toasts.filter((t) => t.id !== id));
				}, newToast.duration);
			}

			return id;
		},
		/**
		 * Remove a toast notification
		 * @param {number} id - Toast ID
		 */
		remove: (id) => {
			update((toasts) => toasts.filter((t) => t.id !== id));
		},
		/**
		 * Clear all toasts
		 */
		clear: () => {
			update(() => []);
		},
		/**
		 * Success toast shorthand
		 * @param {string} message - Toast message
		 */
		success: (message) => {
			return createToastStore().add({ message, type: 'success' });
		},
		/**
		 * Error toast shorthand
		 * @param {string} message - Toast message
		 */
		error: (message) => {
			return createToastStore().add({ message, type: 'error', duration: 5000 });
		},
		/**
		 * Warning toast shorthand
		 * @param {string} message - Toast message
		 */
		warning: (message) => {
			return createToastStore().add({ message, type: 'warning' });
		},
		/**
		 * Info toast shorthand
		 * @param {string} message - Toast message
		 */
		info: (message) => {
			return createToastStore().add({ message, type: 'info' });
		}
	};
}

export const toast = createToastStore();
