<script lang="ts">
	import { shop } from '#lib/stores/shop.svelte';
	import { buildCartWhatsAppUrl, formatRupiah } from '#lib/utils/format';

	function close() {
		shop.toggleCartDrawer(false);
	}

	function checkoutWhatsApp() {
		if (shop.cart.length === 0) {
			shop.showToast('Keranjang Anda masih kosong!');
			return;
		}
		window.open(buildCartWhatsAppUrl(shop.cart), '_blank');
	}
</script>

<div
	class="cart-overlay"
	class:active={shop.isCartOpen}
	id="cartOverlay"
	role="presentation"
	onclick={close}
></div>

<div class="cart-drawer" class:active={shop.isCartOpen} id="cartDrawer">
	<div class="cart-header">
		<h3><i class="ri-shopping-bag-3-line"></i> Keranjang Belanja</h3>
		<button type="button" class="close-btn" onclick={close} title="Tutup">
			<i class="ri-close-line"></i>
		</button>
	</div>

	<div class="cart-body" id="cartDrawerBody">
		{#if shop.cart.length === 0}
			<div class="empty-cart" style="text-align: center; padding: 3rem 1rem; color: #64748b;">
				<i
					class="ri-shopping-bag-line"
					style="font-size: 3.5rem; color: #cbd5e1; margin-bottom: 1rem; display: block;"
				></i>
				<h4>Keranjang Masih Kosong</h4>
				<p>Silakan pilih sepeda atau sparepart impian Anda di katalog kami.</p>
			</div>
		{:else}
			{#each shop.cart as item (item.id)}
				<div class="cart-item">
					<img src={item.image} alt={item.name} class="cart-item-img" />
					<div class="cart-item-info">
						<h4 class="cart-item-title">{item.name}</h4>
						<span class="cart-item-price">{formatRupiah(item.price)}</span>
						<div class="cart-item-qty">
							<button
								type="button"
								class="qty-btn"
								onclick={() => shop.updateQuantity(item.id, -1)}
							>
								-
							</button>
							<span style="font-weight: 700; font-size: 0.85rem;">{item.quantity}</span>
							<button
								type="button"
								class="qty-btn"
								onclick={() => shop.updateQuantity(item.id, 1)}
							>
								+
							</button>
							<button
								type="button"
								onclick={() => shop.removeFromCart(item.id)}
								style="margin-left: auto; background: none; color: #ef4444; font-size: 1.1rem;"
								title="Hapus"
							>
								<i class="ri-delete-bin-line"></i>
							</button>
						</div>
					</div>
				</div>
			{/each}
		{/if}
	</div>

	<div class="cart-footer">
		<div class="cart-total-row">
			<span>Total Est.:</span>
			<span class="total-amount" id="cartTotalAmount">{formatRupiah(shop.cartTotal)}</span>
		</div>

		<button
			type="button"
			class="btn btn-whatsapp"
			style="width: 100%; font-size: 0.95rem;"
			onclick={checkoutWhatsApp}
		>
			<i class="ri-whatsapp-line"></i> Pesan via WhatsApp Direct
		</button>
	</div>
</div>
