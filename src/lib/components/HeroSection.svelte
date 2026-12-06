<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
	import { STORE_PHONE_NUMBER } from '#lib/data/store';
</script>

<section class="hero" id="beranda">
	<div class="hero-bg-accent"></div>
	<div class="container hero-grid">
		<div class="hero-content" use:reveal={{ variant: 'up', delay: 50 }}>
			<div class="hero-subtitle">
				<i class="ri-fire-fill"></i> Toko Sepeda &amp; Sparepart Terpercaya #1
			</div>
			<h1 class="hero-title">
				Gowes Lebih Kencang dengan <span>Sepeda &amp; Sparepart</span> Impian
			</h1>
			<p class="hero-desc">
				Putra Sunda Jaya menyediakan koleksi sepeda MTB, Road Bike, Sepeda Lipat, dan 100% sparepart
				original Shimano, SRAM, RockShox dengan jaminan servis profesional &amp; garansi resmi.
			</p>

			<div class="hero-buttons">
				<a href="#katalog" class="btn btn-primary">
					<i class="ri-shopping-bag-3-line"></i> Jelajahi Produk
				</a>
				<a
					href={`https://wa.me/${STORE_PHONE_NUMBER}?text=Halo%20Putra%20Sunda%20Jaya`}
					target="_blank"
					rel="noopener"
					class="btn btn-whatsapp"
				>
					<i class="ri-whatsapp-line"></i> Chat WA 0816-1918-515
				</a>
			</div>
		</div>

		<div class="hero-image-wrapper" use:reveal={{ variant: 'scale', delay: 150 }}>
			<div class="hero-img-card">
				<img src="/images/hero_banner.png" alt="Showroom Sepeda Putra Sunda Jaya" />
			</div>

			<div class="hero-float-badge">
				<div class="float-icon">
					<i class="ri-award-fill"></i>
				</div>
				<div class="float-text">
					<strong>100% Original Brand</strong>
					<span>Garansi Resmi &amp; Free Servis</span>
				</div>
			</div>
		</div>
	</div>
</section>
