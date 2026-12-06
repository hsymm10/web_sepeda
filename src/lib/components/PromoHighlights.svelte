<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
	import { STORE_PHONE_NUMBER } from '#lib/data/store';
	import { shop } from '#lib/stores/shop.svelte';
</script>

<section class="promo-highlights-section">
	<div class="container promo-grid">
		<!-- Card 1: Gratis Servis -->
		<div class="promo-card promo-card-1" use:reveal={{ variant: 'up', delay: 0 }}>
			<iconify-icon icon="solar:settings-minimalistic-bold-duotone" class="promo-icon-badge"
			></iconify-icon>
			<div class="promo-card-content">
				<span class="promo-tag">
					<iconify-icon icon="solar:gift-bold" style="font-size: 1rem;"></iconify-icon> Promo Eksklusif
				</span>
				<h3 class="promo-title">Paket Gratis Servis 1 Tahun Setiap Pembelian Unit Sepeda</h3>
			</div>
			<a
				href={`https://wa.me/${STORE_PHONE_NUMBER}?text=Halo%20Putra%20Sunda%20Jaya,%20saya%20mau%20tanya%20Promo%20Paket%20Gratis%20Servis`}
				target="_blank"
				rel="noopener"
				class="btn"
			>
				Klaim Promo WA <i class="ri-arrow-right-line"></i>
			</a>
		</div>

		<!-- Card 2: Diskon Sparepart -->
		<div class="promo-card promo-card-2" use:reveal={{ variant: 'up', delay: 100 }}>
			<iconify-icon icon="ph:gear-duotone" class="promo-icon-badge"></iconify-icon>
			<div class="promo-card-content">
				<span class="promo-tag">
					<iconify-icon icon="solar:sale-bold" style="font-size: 1rem;"></iconify-icon> Diskon Up to 25%
				</span>
				<h3 class="promo-title">Diskon Sparepart Shimano Original &amp; Groupset Deore XT</h3>
			</div>
			<a href="#katalog" class="btn" onclick={() => shop.setCategory('sparepart')}>
				Lihat Katalog Sparepart <i class="ri-arrow-right-line"></i>
			</a>
		</div>

		<!-- Card 3: Voucher Aksesoris -->
		<div class="promo-card promo-card-3" use:reveal={{ variant: 'up', delay: 200 }}>
			<iconify-icon icon="ph:helmet-duotone" class="promo-icon-badge"></iconify-icon>
			<div class="promo-card-content">
				<span class="promo-tag">
					<iconify-icon icon="solar:ticket-bold" style="font-size: 1rem;"></iconify-icon> Special Voucher
				</span>
				<h3 class="promo-title">Voucher Aksesoris &amp; Helm Safety Hemat S.D 100 Ribu</h3>
			</div>
			<a href="#katalog" class="btn" onclick={() => shop.setCategory('aksesoris')}>
				Belanja Aksesoris <i class="ri-arrow-right-line"></i>
			</a>
		</div>
	</div>
</section>
