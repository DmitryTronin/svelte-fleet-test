<script>
	import { createEventDispatcher } from 'svelte';

	export let isOpen = false;
	export let title = '';
	export let size = 'md'; // sm, md, lg, xl

	const dispatch = createEventDispatcher();

	const sizes = {
		sm: 'max-w-md',
		md: 'max-w-lg',
		lg: 'max-w-2xl',
		xl: 'max-w-4xl'
	};

	function handleClose() {
		dispatch('close');
	}

	function handleBackdropClick(e) {
		if (e.target === e.currentTarget) {
			handleClose();
		}
	}
</script>

{#if isOpen}
	<div
		class="fixed inset-0 z-50 overflow-y-auto"
		aria-labelledby="modal-title"
		role="dialog"
		aria-modal="true"
	>
		<div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
			<!-- Backdrop -->
			<div
				class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
				on:click={handleBackdropClick}
			></div>

			<!-- Modal content -->
			<div
				class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle {sizes[
					size
				]} w-full"
			>
				{#if title || $$slots.header}
					<div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
						<div class="flex items-center justify-between">
							<h3 class="text-lg font-medium text-gray-900" id="modal-title">
								{#if $$slots.header}
									<slot name="header" />
								{:else}
									{title}
								{/if}
							</h3>
							<button
								on:click={handleClose}
								class="text-gray-400 hover:text-gray-500 focus:outline-none"
							>
								<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M6 18L18 6M6 6l12 12"
									/>
								</svg>
							</button>
						</div>
					</div>
				{/if}

				<div class="bg-white px-6 py-4">
					<slot />
				</div>

				{#if $$slots.footer}
					<div class="bg-gray-50 px-6 py-4 border-t border-gray-200">
						<slot name="footer" />
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}
