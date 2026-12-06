<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
</script>

<section class="features-bar">
	<div class="container features-grid">
		<div class="feature-item" use:reveal={{ delay: 0 }}>
			<div class="feature-icon"><i class="ri-truck-line"></i></div>
			<div class="feature-info">
				<h4>Pengiriman Aman</h4>
				<p>Packing peti kayu khusus sepeda</p>
			</div>
		</div>

		<div class="feature-item" use:reveal={{ delay: 80 }}>
			<div class="feature-icon"><i class="ri-shield-star-line"></i></div>
			<div class="feature-info">
				<h4>Garansi Resmi</h4>
				<p>Garansi resmi pabrikan s.d 5 Tahun</p>
			</div>
		</div>

		<div class="feature-item" use:reveal={{ delay: 160 }}>
			<div class="feature-icon"><i class="ri-tools-line"></i></div>
			<div class="feature-info">
				<h4>Teknisi Profesional</h4>
				<p>Servis &amp; rakit sepeda presisi tinggi</p>
			</div>
		</div>

		<div class="feature-item" use:reveal={{ delay: 240 }}>
			<div class="feature-icon"><i class="ri-whatsapp-line"></i></div>
			<div class="feature-info">
				<h4>Konsultasi Gratis</h4>
				<p>WA CS: 0816-1918-515</p>
			</div>
		</div>
	</div>
</section>
