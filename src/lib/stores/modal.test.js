import { describe, it, expect, beforeEach } from 'vitest';
import { get } from 'svelte/store';
import { modal } from './modal.js';

describe('modal store', () => {
	beforeEach(() => {
		// Reset modal state before each test
		modal.close();
	});

	describe('initial state', () => {
		it('should start with closed state', () => {
			const state = get(modal);
			expect(state.isOpen).toBe(false);
			expect(state.component).toBeNull();
			expect(state.props).toEqual({});
		});
	});

	describe('open', () => {
		it('should open modal with component', () => {
			const TestComponent = { name: 'TestComponent' };
			modal.open({ component: TestComponent });

			const state = get(modal);
			expect(state.isOpen).toBe(true);
			expect(state.component).toBe(TestComponent);
			expect(state.props).toEqual({});
		});

		it('should open modal with component and props', () => {
			const TestComponent = { name: 'TestComponent' };
			const props = { title: 'Test Modal', id: 123 };

			modal.open({ component: TestComponent, props });

			const state = get(modal);
			expect(state.isOpen).toBe(true);
			expect(state.component).toBe(TestComponent);
			expect(state.props).toEqual(props);
		});

		it('should default to empty props if not provided', () => {
			const TestComponent = { name: 'TestComponent' };
			modal.open({ component: TestComponent });

			const state = get(modal);
			expect(state.props).toEqual({});
		});

		it('should replace existing modal when opening new one', () => {
			const FirstComponent = { name: 'FirstComponent' };
			const SecondComponent = { name: 'SecondComponent' };

			modal.open({ component: FirstComponent, props: { id: 1 } });
			modal.open({ component: SecondComponent, props: { id: 2 } });

			const state = get(modal);
			expect(state.isOpen).toBe(true);
			expect(state.component).toBe(SecondComponent);
			expect(state.props).toEqual({ id: 2 });
		});

		it('should handle complex props objects', () => {
			const TestComponent = { name: 'TestComponent' };
			const complexProps = {
				user: { name: 'John', email: 'john@example.com' },
				items: [1, 2, 3],
				callback: () => {},
				nested: { deep: { value: 'test' } }
			};

			modal.open({ component: TestComponent, props: complexProps });

			const state = get(modal);
			expect(state.props).toEqual(complexProps);
		});
	});

	describe('close', () => {
		it('should close an open modal', () => {
			const TestComponent = { name: 'TestComponent' };
			modal.open({ component: TestComponent, props: { id: 1 } });

			let state = get(modal);
			expect(state.isOpen).toBe(true);

			modal.close();

			state = get(modal);
			expect(state.isOpen).toBe(false);
			expect(state.component).toBeNull();
			expect(state.props).toEqual({});
		});

		it('should be safe to call when modal is already closed', () => {
			expect(() => {
				modal.close();
			}).not.toThrow();

			const state = get(modal);
			expect(state.isOpen).toBe(false);
		});

		it('should clear component and props on close', () => {
			const TestComponent = { name: 'TestComponent' };
			modal.open({ component: TestComponent, props: { data: 'test' } });
			modal.close();

			const state = get(modal);
			expect(state.component).toBeNull();
			expect(state.props).toEqual({});
		});
	});

	describe('toggle', () => {
		it('should toggle from closed to open', () => {
			let state = get(modal);
			expect(state.isOpen).toBe(false);

			modal.toggle();

			state = get(modal);
			expect(state.isOpen).toBe(true);
		});

		it('should toggle from open to closed', () => {
			const TestComponent = { name: 'TestComponent' };
			modal.open({ component: TestComponent });

			let state = get(modal);
			expect(state.isOpen).toBe(true);

			modal.toggle();

			state = get(modal);
			expect(state.isOpen).toBe(false);
		});

		it('should preserve component and props when toggling', () => {
			const TestComponent = { name: 'TestComponent' };
			const props = { id: 123 };

			modal.open({ component: TestComponent, props });
			modal.toggle();

			const state = get(modal);
			expect(state.isOpen).toBe(false);
			expect(state.component).toBe(TestComponent);
			expect(state.props).toEqual(props);
		});

		it('should allow multiple toggles', () => {
			const TestComponent = { name: 'TestComponent' };
			modal.open({ component: TestComponent });

			modal.toggle();
			let state = get(modal);
			expect(state.isOpen).toBe(false);

			modal.toggle();
			state = get(modal);
			expect(state.isOpen).toBe(true);

			modal.toggle();
			state = get(modal);
			expect(state.isOpen).toBe(false);
		});
	});

	describe('store subscription', () => {
		it('should notify subscribers when modal state changes', () => {
			const TestComponent = { name: 'TestComponent' };
			const states = [];

			const unsubscribe = modal.subscribe((state) => {
				states.push(state.isOpen);
			});

			modal.open({ component: TestComponent });
			modal.close();
			modal.toggle();

			unsubscribe();

			// Initial closed + 3 state changes
			expect(states).toEqual([false, true, false, true]);
		});

		it('should provide full state object to subscribers', () => {
			const TestComponent = { name: 'TestComponent' };
			const props = { id: 1 };
			let lastState;

			const unsubscribe = modal.subscribe((state) => {
				lastState = state;
			});

			modal.open({ component: TestComponent, props });

			unsubscribe();

			expect(lastState).toEqual({
				isOpen: true,
				component: TestComponent,
				props
			});
		});
	});

	describe('workflow scenarios', () => {
		it('should handle open -> close -> open workflow', () => {
			const FirstComponent = { name: 'FirstComponent' };
			const SecondComponent = { name: 'SecondComponent' };

			modal.open({ component: FirstComponent, props: { id: 1 } });
			modal.close();
			modal.open({ component: SecondComponent, props: { id: 2 } });

			const state = get(modal);
			expect(state.isOpen).toBe(true);
			expect(state.component).toBe(SecondComponent);
			expect(state.props).toEqual({ id: 2 });
		});

		it('should handle rapid open calls', () => {
			const components = [
				{ name: 'Component1' },
				{ name: 'Component2' },
				{ name: 'Component3' }
			];

			components.forEach((comp) => {
				modal.open({ component: comp });
			});

			const state = get(modal);
			expect(state.isOpen).toBe(true);
			expect(state.component).toBe(components[2]);
		});

		it('should handle toggle without prior open', () => {
			modal.toggle();

			const state = get(modal);
			expect(state.isOpen).toBe(true);
			expect(state.component).toBeNull();
			expect(state.props).toEqual({});
		});
	});

	describe('edge cases', () => {
		it('should handle null component', () => {
			expect(() => {
				modal.open({ component: null });
			}).not.toThrow();

			const state = get(modal);
			expect(state.isOpen).toBe(true);
			expect(state.component).toBeNull();
		});

		it('should handle undefined props', () => {
			const TestComponent = { name: 'TestComponent' };
			modal.open({ component: TestComponent, props: undefined });

			const state = get(modal);
			expect(state.props).toEqual({});
		});

		it('should handle empty options object', () => {
			expect(() => {
				modal.open({});
			}).not.toThrow();

			const state = get(modal);
			expect(state.isOpen).toBe(true);
		});
	});
});
