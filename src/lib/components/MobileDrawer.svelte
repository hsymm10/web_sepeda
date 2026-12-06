<script lang="ts">
	import { shop } from '#lib/stores/shop.svelte';
	import { STORE_PHONE_NUMBER } from '#lib/data/store';

	function close() {
		shop.toggleMobileDrawer(false);
	}
</script>

<div
	class="mobile-drawer-overlay"
	class:active={shop.isMobileDrawerOpen}
	id="mobileDrawerOverlay"
	role="presentation"
	onclick={close}
></div>

<div class="mobile-drawer" class:active={shop.isMobileDrawerOpen} id="mobileDrawer">
	<div class="mobile-drawer-header">
		<div class="brand-logo">
			<div class="brand-icon"><i class="ri-riding-line"></i></div>
			<div class="brand-text">
				<span class="brand-name">PUTRA SUNDA <span>JAYA</span></span>
			</div>
		</div>
		<button type="button" class="close-btn" onclick={close} aria-label="Tutup Menu">
			<i class="ri-close-line"></i>
		</button>
	</div>

	<ul class="mobile-nav-links">
		<li>
			<a href="#beranda" onclick={close}><i class="ri-home-4-line"></i> Beranda</a>
		</li>
		<li>
			<a href="#kategori-populer" onclick={close}><i class="ri-grid-line"></i> Kategori Populer</a>
		</li>
		<li>
			<a href="#katalog" onclick={close}><i class="ri-shopping-bag-3-line"></i> Katalog Produk</a>
		</li>
		<li>
			<a href="#layanan" onclick={close}><i class="ri-tools-line"></i> Layanan Servis</a>
		</li>
		<li>
			<a href="#sosmed" onclick={close}><i class="ri-instagram-line"></i> Social Media Feed</a>
		</li>
		<li>
			<a href="#kontak" onclick={close}><i class="ri-phone-line"></i> Kontak &amp; Lokasi</a>
		</li>
	</ul>

	<div style="margin-top: auto; padding-top: 1.5rem; border-top: 1px solid var(--clr-border);">
		<a
			href={`https://wa.me/${STORE_PHONE_NUMBER}?text=Halo%20Putra%20Sunda%20Jaya`}
			target="_blank"
			rel="noopener"
			class="btn btn-whatsapp"
			style="width: 100%;"
		>
			<i class="ri-whatsapp-line"></i> Chat WA 0816-1918-515
		</a>
	</div>
</div>
