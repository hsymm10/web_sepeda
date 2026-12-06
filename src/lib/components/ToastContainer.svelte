<script lang="ts">
	import { shop } from '#lib/stores/shop.svelte';
</script>

{#if shop.toasts.length > 0}
	<div id="toastContainer" class="toast-container">
		{#each shop.toasts as toast (toast.id)}
			<div class="toast">
				<i class="ri-checkbox-circle-fill toast-icon"></i>
				<span>{toast.message}</span>
			</div>
		{/each}
	</div>
{/if}
