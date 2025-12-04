import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { get } from 'svelte/store';

describe('theme store', () => {
	let mockLocalStorage;
	let mockClassList;
	let mockMatchMedia;

	beforeEach(() => {
		// Mock localStorage
		mockLocalStorage = {
			getItem: vi.fn(),
			setItem: vi.fn(),
			removeItem: vi.fn(),
			clear: vi.fn()
		};

		// Mock document.documentElement.classList
		mockClassList = {
			toggle: vi.fn(),
			add: vi.fn(),
			remove: vi.fn()
		};

		// Mock window.matchMedia
		mockMatchMedia = vi.fn((query) => ({
			matches: false,
			media: query,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn()
		}));

		// Setup global mocks
		global.localStorage = mockLocalStorage;
		global.document = {
			documentElement: {
				classList: mockClassList
			}
		};
		global.window = {
			matchMedia: mockMatchMedia
		};

		// Clear module cache to get fresh instance
		vi.resetModules();
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	describe('initialization', () => {
		it('should initialize with light theme by default in non-browser environment', async () => {
			vi.mock('$app/environment', () => ({
				browser: false
			}));

			const { theme } = await import('./theme.js');
			const state = get(theme);
			expect(state).toBe('light');
		});

		it('should initialize with stored theme from localStorage', async () => {
			mockLocalStorage.getItem.mockReturnValue('dark');

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');
			const state = get(theme);
			expect(state).toBe('dark');
		});

		it('should initialize with light theme if no stored value', async () => {
			mockLocalStorage.getItem.mockReturnValue(null);

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');
			const state = get(theme);
			expect(state).toBe('light');
		});
	});

	describe('set', () => {
		it('should set theme and update localStorage in browser', async () => {
			mockLocalStorage.getItem.mockReturnValue(null);

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.set('dark');

			expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'dark');
			expect(mockClassList.toggle).toHaveBeenCalledWith('dark', true);
			expect(get(theme)).toBe('dark');
		});

		it('should set light theme and update classList', async () => {
			mockLocalStorage.getItem.mockReturnValue(null);

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.set('light');

			expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'light');
			expect(mockClassList.toggle).toHaveBeenCalledWith('dark', false);
			expect(get(theme)).toBe('light');
		});
	});

	describe('toggle', () => {
		it('should toggle from light to dark', async () => {
			mockLocalStorage.getItem.mockReturnValue('light');

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.toggle();

			expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'dark');
			expect(mockClassList.toggle).toHaveBeenCalledWith('dark', true);
			expect(get(theme)).toBe('dark');
		});

		it('should toggle from dark to light', async () => {
			mockLocalStorage.getItem.mockReturnValue('dark');

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.toggle();

			expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'light');
			expect(mockClassList.toggle).toHaveBeenCalledWith('dark', false);
			expect(get(theme)).toBe('light');
		});

		it('should toggle multiple times', async () => {
			mockLocalStorage.getItem.mockReturnValue('light');

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.toggle();
			expect(get(theme)).toBe('dark');

			theme.toggle();
			expect(get(theme)).toBe('light');

			theme.toggle();
			expect(get(theme)).toBe('dark');
		});
	});

	describe('init', () => {
		it('should use stored theme if available', async () => {
			mockLocalStorage.getItem.mockReturnValue('dark');

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.init();

			expect(mockClassList.toggle).toHaveBeenCalledWith('dark', true);
		});

		it('should use system preference if no stored theme', async () => {
			mockLocalStorage.getItem.mockReturnValue(null);
			mockMatchMedia.mockReturnValue({ matches: true });

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.init();

			expect(mockMatchMedia).toHaveBeenCalledWith('(prefers-color-scheme: dark)');
			expect(mockClassList.add).toHaveBeenCalledWith('dark');
		});

		it('should default to light if no stored theme and no dark preference', async () => {
			mockLocalStorage.getItem.mockReturnValue(null);
			mockMatchMedia.mockReturnValue({ matches: false });

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			// The store should already be light by default
			theme.init();

			expect(mockClassList.add).not.toHaveBeenCalled();
		});
	});

	describe('store subscription', () => {
		it('should notify subscribers when theme changes', async () => {
			mockLocalStorage.getItem.mockReturnValue('light');

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');
			const themes = [];

			const unsubscribe = theme.subscribe((value) => {
				themes.push(value);
			});

			theme.set('dark');
			theme.set('light');
			theme.toggle();

			unsubscribe();

			expect(themes).toEqual(['light', 'dark', 'light', 'dark']);
		});
	});

	describe('edge cases', () => {
		it('should handle auto theme value', async () => {
			mockLocalStorage.getItem.mockReturnValue(null);

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');

			theme.set('auto');

			expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'auto');
			expect(get(theme)).toBe('auto');
		});

		it('should handle invalid stored theme gracefully', async () => {
			mockLocalStorage.getItem.mockReturnValue('invalid-theme');

			vi.mock('$app/environment', () => ({
				browser: true
			}));

			const { theme } = await import('./theme.js');
			const state = get(theme);

			// Should still initialize with the stored value
			expect(state).toBe('invalid-theme');
		});
	});
});
