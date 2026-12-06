<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
</script>

<section class="social-hub-section" id="sosmed">
	<div class="container">
		<div class="section-header" use:reveal={{ variant: 'up' }}>
			<span class="section-tag">Komunitas &amp; Media Sosial</span>
			<h2 class="section-title">Ikuti Instagram &amp; TikTok Kami</h2>
			<p class="section-desc">
				Dapatkan update stok unit sepeda terbaru, promo khusus, video unboxing sparepart, dan tips
				perawatan sepeda setiap harinya.
			</p>
		</div>

		<div class="social-cards-grid">
			<!-- Instagram Card -->
			<div class="social-card social-card-ig" use:reveal={{ variant: 'up', delay: 50 }}>
				<div class="social-card-header">
					<div class="social-card-icon ig-icon">
						<i class="ri-instagram-line"></i>
					</div>
					<div class="social-card-info">
						<h3>@putrasundajaya_bike</h3>
						<p>Instagram Official Store</p>
					</div>
				</div>

				<div class="social-card-body">
					<p>
						Galeri foto rakitan sepeda kustom, testimoni pelanggan, katalog warna terbaru, dan reels
						tips gowes hemat bertenaga.
					</p>
				</div>

				<div class="social-post-preview">
					<img src="/images/mtb_bike.png" alt="Instagram Post 1" />
					<img src="/images/road_bike.png" alt="Instagram Post 2" />
					<img src="/images/hero_banner.png" alt="Instagram Post 3" />
				</div>

				<a href="https://instagram.com" target="_blank" rel="noopener" class="btn btn-ig">
					<i class="ri-instagram-line"></i> Follow Instagram Kami
				</a>
			</div>

			<!-- TikTok Card -->
			<div class="social-card social-card-tt" use:reveal={{ variant: 'up', delay: 150 }}>
				<div class="social-card-header">
					<div class="social-card-icon tt-icon">
						<i class="ri-tiktok-line"></i>
					</div>
					<div class="social-card-info">
						<h3>@putrasundajaya_official</h3>
						<p>TikTok Official Store</p>
					</div>
				</div>

				<div class="social-card-body">
					<p>
						Video pendek cek suara jangkrik freehub, uji kekuatan frame carbon, tutorial ganti rantai
						sendiri, &amp; LIVE promo diskon!
					</p>
				</div>

				<div class="social-post-preview">
					<img src="/images/road_bike.png" alt="TikTok Preview 1" />
					<img src="/images/mtb_bike.png" alt="TikTok Preview 2" />
					<img src="/images/hero_banner.png" alt="TikTok Preview 3" />
				</div>

				<a href="https://tiktok.com" target="_blank" rel="noopener" class="btn btn-tt">
					<i class="ri-tiktok-line"></i> Follow TikTok Kami
				</a>
			</div>
		</div>
	</div>
</section>

