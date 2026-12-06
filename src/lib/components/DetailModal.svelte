<script lang="ts">
	import { shop } from '#lib/stores/shop.svelte';
	import {
		buildProductWhatsAppUrl,
		buildServiceWhatsAppUrl,
		formatRupiah
	} from '#lib/utils/format';

	const isOpen = $derived(shop.quickViewProduct !== null || shop.selectedService !== null);

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && isOpen) {
			shop.closeModal();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div
	class="modal-overlay"
	class:active={isOpen}
	id="quickViewModal"
	role="presentation"
	onclick={(e) => {
		if (e.target === e.currentTarget) shop.closeModal();
	}}
>
	<div class="modal-container" role="dialog" aria-modal="true">
		<button
			type="button"
			class="close-btn modal-close"
			onclick={() => shop.closeModal()}
			title="Tutup"
		>
			<i class="ri-close-line"></i>
		</button>

		<div id="modalContentContainer">
			{#if shop.quickViewProduct}
				{@const product = shop.quickViewProduct}
				<div class="modal-body-grid">
					<div class="modal-img-box">
						<img src={product.image} alt={product.name} />
					</div>

					<div class="modal-info">
						<span class="badge badge-primary" style="margin-bottom: 0.5rem;">{product.type}</span>
						<h3>{product.name}</h3>

						<div class="product-rating" style="margin-bottom: 1rem;">
							<i class="ri-star-fill"></i> <strong>{product.rating}</strong>
						</div>

						<div class="price-block" style="margin-bottom: 1rem;">
							{#if product.originalPrice}
								<span class="original-price">{formatRupiah(product.originalPrice)}</span>
							{/if}
							<span class="current-price" style="font-size: 1.5rem; color: var(--clr-primary);">
								{formatRupiah(product.price)}
							</span>
						</div>

						<p style="color: var(--clr-text-muted); font-size: 0.9rem; margin-bottom: 1.25rem;">
							{product.description}
						</p>

						<h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;">
							Spesifikasi Utama:
						</h4>
						<ul class="modal-specs-list">
							{#each Object.entries(product.specs) as [key, val]}
								<li><strong>{key}:</strong> <span>{val}</span></li>
							{/each}
						</ul>

						<div class="modal-action-buttons">
							<button
								type="button"
								class="btn btn-primary"
								style="flex: 1;"
								onclick={() => {
									shop.addToCart(product);
									shop.closeModal();
								}}
							>
								<i class="ri-shopping-cart-2-line"></i> Tambah Keranjang
							</button>
							<a
								href={buildProductWhatsAppUrl(product)}
								target="_blank"
								rel="noopener"
								class="btn btn-whatsapp"
								style="flex: 1;"
							>
								<i class="ri-whatsapp-line"></i> Beli Langsung
							</a>
						</div>
					</div>
				</div>
			{:else if shop.selectedService}
				{@const service = shop.selectedService}
				<div class="modal-body-grid">
					<div class="modal-img-box">
						<img src={service.image} alt={service.title} />
					</div>

					<div class="modal-info">
						<span class="badge badge-primary" style="margin-bottom: 0.5rem;">{service.badge}</span>
						<h3>{service.title}</h3>

						<div class="price-block" style="margin: 1rem 0;">
							<span style="font-size: 0.85rem; color: #64748b;">Biaya Jasa Servis:</span>
							<span class="current-price" style="font-size: 1.5rem; color: var(--clr-primary);">
								{service.price}
							</span>
						</div>

						<p style="color: var(--clr-text-muted); font-size: 0.9rem; margin-bottom: 1rem;">
							<i class="ri-time-line"></i> Estimasi Pengerjaan:
							<strong>{service.estimatedTime}</strong>
						</p>

						<h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;">
							Rincian Pengerjaan Servis:
						</h4>
						<ul style="list-style: none; margin-bottom: 1.5rem;">
							{#each service.details as item}
								<li
									style="padding: 0.4rem 0; border-bottom: 1px dashed #e2e8f0; display: flex; align-items: flex-start; gap: 0.5rem;"
								>
									<i
										class="ri-checkbox-circle-fill"
										style="color: var(--clr-primary); margin-top: 0.2rem;"
									></i>
									<span>{item}</span>
								</li>
							{/each}
						</ul>

						<a
							href={buildServiceWhatsAppUrl(service.title)}
							target="_blank"
							rel="noopener"
							class="btn btn-whatsapp"
							style="width: 100%;"
						>
							<i class="ri-whatsapp-line"></i> Booking Servis via WA 0816-1918-515
						</a>
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
