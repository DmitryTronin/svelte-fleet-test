import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Theme store for managing dark/light mode
 */
function createThemeStore() {
	// Get initial theme from localStorage or default to 'light'
	const stored = browser ? localStorage.getItem('theme') : null;
	const initial = stored || 'light';

	const { subscribe, set, update } = writable(initial);

	return {
		subscribe,
		/**
		 * Set the theme
		 * @param {string} theme - Theme name ('light', 'dark', 'auto')
		 */
		set: (theme) => {
			if (browser) {
				localStorage.setItem('theme', theme);
				document.documentElement.classList.toggle('dark', theme === 'dark');
			}
			set(theme);
		},
		/**
		 * Toggle between light and dark themes
		 */
		toggle: () => {
			update((current) => {
				const newTheme = current === 'light' ? 'dark' : 'light';
				if (browser) {
					localStorage.setItem('theme', newTheme);
					document.documentElement.classList.toggle('dark', newTheme === 'dark');
				}
				return newTheme;
			});
		},
		/**
		 * Initialize theme from system preference
		 */
		init: () => {
			if (browser) {
				const stored = localStorage.getItem('theme');
				if (stored) {
					document.documentElement.classList.toggle('dark', stored === 'dark');
					set(stored);
				} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
					document.documentElement.classList.add('dark');
					set('dark');
				}
			}
		}
	};
}

export const theme = createThemeStore();
