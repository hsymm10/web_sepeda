<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
	import { STORE_PHONE_NUMBER } from '#lib/data/store';
</script>

<footer class="footer" id="kontak">
	<div class="container footer-grid" use:reveal={{ variant: 'up' }}>
		<div class="footer-brand">
			<a href="#beranda" class="brand-logo">
				<div class="brand-icon"><i class="ri-riding-line"></i></div>
				<div class="brand-text">
					<span class="brand-name">PUTRA SUNDA <span>JAYA</span></span>
					<span class="brand-tagline">Toko Sepeda &amp; Sparepart</span>
				</div>
			</a>
			<p>
				Pusat penjualan sepeda MTB, Road Bike, Sepeda Lipat, serta suku cadang original terlengkap
				dengan harga bersahabat dan layanan purna jual terbaik.
			</p>
		</div>

		<div>
			<h4 class="footer-title">Navigasi Quick</h4>
			<ul class="footer-links">
				<li><a href="#beranda">Beranda Utama</a></li>
				<li><a href="#kategori-populer">Kategori Populer</a></li>
				<li><a href="#katalog">Katalog Sparepart</a></li>
				<li><a href="#layanan">Layanan Servis</a></li>
				<li><a href="#sosmed">Instagram &amp; TikTok</a></li>
			</ul>
		</div>

		<div>
			<h4 class="footer-title">Layanan Bengkel</h4>
			<ul class="footer-links">
				<li><a href="#layanan">Bike Fitting Presisi</a></li>
				<li><a href="#layanan">Servis &amp; Tune-Up Total</a></li>
				<li><a href="#layanan">Rakit Kustom Bike</a></li>
				<li><a href="#layanan">Overhaul Suspensi</a></li>
				<li><a href="#katalog">Cek Originalitas Shimano</a></li>
			</ul>
		</div>

		<div>
			<h4 class="footer-title">Lokasi &amp; Kontak Toko</h4>
			<div class="footer-contact-item">
				<i class="ri-map-pin-line"></i>
				<div>
					<strong>Alamat Toko:</strong><br />
					Jl. Raya Kayu Tinggi No.7-72, RT.5/RW.11, Cakung Tim., Kec. Cakung, Kota Jakarta Timur, DKI
					Jakarta 13910
				</div>
			</div>

			<div class="footer-contact-item">
				<i class="ri-time-line"></i>
				<div>
					<strong>Jam Operasional:</strong><br />
					Setiap Hari: 09.00 – 20.00 WIB
				</div>
			</div>

			<div class="footer-contact-item">
				<i class="ri-whatsapp-line"></i>
				<div>
					<strong>WhatsApp CS:</strong><br />
					<a
						href={`https://wa.me/${STORE_PHONE_NUMBER}`}
						target="_blank"
						rel="noopener"
						style="color: var(--clr-whatsapp); font-weight: 700;"
					>
						0816-1918-515
					</a>
				</div>
			</div>

			<div style="margin-top: 1rem;">
				<a
					href="https://maps.app.goo.gl/kgKuJYaKbcwKUzRD8"
					target="_blank"
					rel="noopener"
					class="btn btn-outline-light"
					style="font-size: 0.8rem; padding: 0.6rem 1rem; width: 100%;"
				>
					<i class="ri-map-2-line"></i> Buka Petunjuk di Google Maps
				</a>
			</div>
		</div>
	</div>

	<div class="container footer-bottom" use:reveal={{ variant: 'fade', delay: 100 }}>
		<p>&copy; 2026 Putra Sunda Jaya. Hak Cipta Dilindungi Undang-Undang.</p>
		<div style="display: flex; gap: 1rem; color: #64748b; font-size: 1.2rem;">
			<i class="ri-visa-line" title="Visa"></i>
			<i class="ri-mastercard-line" title="Mastercard"></i>
			<i class="ri-bank-card-line" title="Transfer Bank"></i>
			<i class="ri-qr-code-line" title="QRIS Payment"></i>
		</div>
	</div>
</footer>
