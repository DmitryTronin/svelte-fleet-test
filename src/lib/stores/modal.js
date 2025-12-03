import { writable } from 'svelte/store';

/**
 * Modal store for managing modal state
 */
function createModalStore() {
	const { subscribe, set, update } = writable({
		isOpen: false,
		component: null,
		props: {}
	});

	return {
		subscribe,
		/**
		 * Open a modal
		 * @param {Object} options - Modal options
		 * @param {any} options.component - Svelte component to render
		 * @param {Object} options.props - Props to pass to component
		 */
		open: (options) => {
			set({
				isOpen: true,
				component: options.component,
				props: options.props || {}
			});
		},
		/**
		 * Close the modal
		 */
		close: () => {
			set({
				isOpen: false,
				component: null,
				props: {}
			});
		},
		/**
		 * Toggle modal state
		 */
		toggle: () => {
			update((state) => ({
				...state,
				isOpen: !state.isOpen
			}));
		}
	};
}

export const modal = createModalStore();
