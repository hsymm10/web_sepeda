<script lang="ts">
	import { onMount } from 'svelte';
	import { dragScroll } from '#lib/actions/dragScroll';
	import { reveal } from '#lib/actions/reveal';
	import { shop } from '#lib/stores/shop.svelte';
	import type { CategoryFilter } from '#lib/types';
	import { formatRupiah } from '#lib/utils/format';

	let productsContainer: HTMLDivElement | undefined = $state();
	let isPaused = $state(false);

	const filterTabs: { label: string; value: CategoryFilter }[] = [
		{ label: 'Semua Produk', value: 'semua' },
		{ label: 'Sepeda', value: 'sepeda' },
		{ label: 'Sparepart', value: 'sparepart' },
		{ label: 'Aksesoris', value: 'aksesoris' }
	];

	const shouldLoop = $derived(shop.filteredProducts.length >= 3);
	const displayedProducts = $derived(
		shouldLoop ? [...shop.filteredProducts, ...shop.filteredProducts] : shop.filteredProducts
	);

	function scrollSliderRight() {
		if (!productsContainer) return;
		const scrollAmount = window.innerWidth <= 768 ? 185 : 260;
		productsContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
	}

	// Reset scroll to start when category changes
	$effect(() => {
		shop.activeCategory;
		if (productsContainer) {
			productsContainer.scrollLeft = 0;
		}
	});

	onMount(() => {
		const container = productsContainer;
		if (!container) return;

		const getStepSize = () => {
			const firstCard = container.querySelector<HTMLElement>('.product-card-scroll');
			if (!firstCard) return 240;
			const styles = getComputedStyle(container);
			const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
			return firstCard.offsetWidth + gap;
		};

		const normalizeLoop = () => {
			if (!shouldLoop) return;
			const halfWidth = container.scrollWidth / 2;
			if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
				container.scrollLeft -= halfWidth;
			}
		};

		const interval = setInterval(() => {
			if (isPaused || shop.quickViewProduct !== null) return;
			if (container.scrollWidth <= container.clientWidth + 4) return;

			if (shouldLoop) {
				const halfWidth = container.scrollWidth / 2;
				if (container.scrollLeft >= halfWidth - 4) {
					container.scrollLeft -= halfWidth;
				}
				container.scrollBy({ left: getStepSize(), behavior: 'smooth' });
			} else {
				const atEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 8;
				if (atEnd) {
					container.scrollTo({ left: 0, behavior: 'smooth' });
				} else {
					container.scrollBy({ left: getStepSize(), behavior: 'smooth' });
				}
			}
		}, 3000);

		const pause = () => {
			isPaused = true;
		};
		const resume = () => {
			isPaused = false;
		};

		container.addEventListener('scroll', normalizeLoop, { passive: true });
		container.addEventListener('mouseenter', pause);
		container.addEventListener('mouseleave', resume);
		container.addEventListener('touchstart', pause, { passive: true });
		container.addEventListener('touchend', resume);
		container.addEventListener('mousedown', pause);
		container.addEventListener('mouseup', resume);

		return () => {
			clearInterval(interval);
			container.removeEventListener('scroll', normalizeLoop);
			container.removeEventListener('mouseenter', pause);
			container.removeEventListener('mouseleave', resume);
			container.removeEventListener('touchstart', pause);
			container.removeEventListener('touchend', resume);
			container.removeEventListener('mousedown', pause);
			container.removeEventListener('mouseup', resume);
		};
	});
</script>

<section class="products-section" id="katalog">
	<div class="container">
		<div class="section-header" use:reveal={{ variant: 'up' }}>
			<span class="section-tag">Pajangan Produk Terlaris</span>
			<h2 class="section-title">Paling Laris</h2>
			<p class="section-desc">
				Geser produk dengan kursor atau jari Anda ke samping untuk menelusuri koleksi kami.
			</p>
		</div>

		<!-- Filter Controls -->
		<div class="filter-bar" use:reveal={{ variant: 'up', delay: 80 }}>
			<div class="filter-tabs">
				{#each filterTabs as tab}
					<button
						type="button"
						class="filter-tab"
						class:active={shop.activeCategory === tab.value}
						onclick={() => shop.setCategory(tab.value)}
					>
						{tab.label}
					</button>
				{/each}
			</div>
		</div>

		<!-- Orange Banner (Left, Stationary) + Product Scroller (Right, Overlapping & Fading before text) -->
		<div class="rodalink-stage" use:reveal={{ variant: 'up', delay: 140 }}>
			<div class="rodalink-hero-wrapper">
				<div class="rodalink-banner-left">
					<div class="rodalink-icon-circle">
						<i class="ri-arrow-up-line"></i>
					</div>

					<div class="rodalink-banner-text">
						<span class="banner-sub">Dipilih Ribuan Pesepeda<br />Untuk pengalaman yang lebih</span>
						<div class="banner-main">
							Terbukti Jadi
							<span>FAVORIT!</span>
						</div>
					</div>
				</div>

				<div
					class="product-scroll-slider"
					id="productsContainer"
					bind:this={productsContainer}
					use:dragScroll
				>
					{#if shop.filteredProducts.length === 0}
						<div style="text-align: center; padding: 3rem 1rem; color: #64748b; min-width: 280px;">
							<i
								class="ri-search-eye-line"
								style="font-size: 3rem; color: #cbd5e1; display: block; margin-bottom: 1rem;"
							></i>
							<h3 style="font-size: 1.2rem; font-weight: 700; color: #0f172a;">
								Produk Tidak Ditemukan
							</h3>
							<p>Coba gunakan kata kunci pencarian lain atau pilih kategori berbeda.</p>
						</div>
					{:else}
						{#each displayedProducts as product, index (`${product.id}-${index}`)}
							<div class="product-card-scroll">
								<div class="product-image-box">
									<div class="product-badges">
										{#if product.badge}
											<span class="badge badge-primary">{product.badge}</span>
										{/if}
										{#if product.discount}
											<span class="badge badge-sale">Hemat {product.discount}</span>
										{/if}
									</div>
									<img src={product.image} alt={product.name} loading="lazy" />
									<div class="product-actions-hover">
										<button
											type="button"
											class="quick-view-btn"
											onclick={() => shop.openQuickView(product)}
										>
											<i class="ri-eye-line"></i> Quick View
										</button>
									</div>
								</div>

								<div class="product-details">
									<h3 class="product-title" title={product.name}>{product.name}</h3>

									<div class="price-block" style="margin-bottom: 0.4rem;">
										{#if product.originalPrice}
											<span class="original-price">{formatRupiah(product.originalPrice)}</span>
										{/if}
										<span class="current-price">{formatRupiah(product.price)}</span>
									</div>

									<div style="margin-bottom: 0.45rem;">
										<span class="badge-cicilan">Cicilan 0%</span>
									</div>

									<div class="product-rating">
										<i class="ri-star-fill"></i>
										<span>{product.rating}</span>
									</div>

									<div class="product-bottom">
										<button
											type="button"
											class="add-cart-btn"
											style="width: 100%; border-radius: 8px; font-size: 0.82rem; height: 36px; display: flex; align-items: center; justify-content: center; gap: 0.35rem;"
											onclick={() => shop.addToCart(product)}
										>
											<i class="ri-shopping-cart-2-line"></i> Tambah Keranjang
										</button>
									</div>
								</div>
							</div>
						{/each}
					{/if}
				</div>
			</div>

			<button
				type="button"
				class="slider-next-arrow"
				id="sliderNextBtn"
				onclick={scrollSliderRight}
				title="Lihat Produk Selanjutnya"
			>
				<i class="ri-arrow-right-s-line"></i>
			</button>
		</div>
	</div>
</section>
