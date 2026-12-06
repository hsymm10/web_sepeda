<script lang="ts">
	import { onMount } from 'svelte';
	import { dragScroll } from '#lib/actions/dragScroll';
	import { reveal } from '#lib/actions/reveal';
	import { servicesData } from '#lib/data/store';
	import { shop } from '#lib/stores/shop.svelte';

	// Duplicate list for seamless infinite loop scrolling
	const loopedServices = [...servicesData, ...servicesData];

	let sliderEl: HTMLDivElement | undefined = $state();
	let isPaused = $state(false);

	onMount(() => {
		const container = sliderEl;
		if (!container) return;

		const getStepSize = () => {
			const firstCard = container.querySelector<HTMLElement>('.service-card-scroll');
			if (!firstCard) return 320;
			const styles = getComputedStyle(container);
			const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
			return firstCard.offsetWidth + gap;
		};

		const normalizeLoop = () => {
			const halfWidth = container.scrollWidth / 2;
			if (halfWidth <= 0) return;

			if (container.scrollLeft >= halfWidth) {
				container.scrollLeft -= halfWidth;
			}
		};

		const interval = setInterval(() => {
			if (isPaused) return;

			const halfWidth = container.scrollWidth / 2;
			if (container.scrollLeft >= halfWidth - 4) {
				container.scrollLeft -= halfWidth;
			}

			container.scrollBy({
				left: getStepSize(),
				behavior: 'smooth'
			});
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

<section class="services-section" id="layanan">
	<div class="container">
		<div class="section-header" use:reveal={{ variant: 'up' }}>
			<span class="section-tag">Layanan Spesialis Bengkel</span>
			<h2 class="section-title">Servis &amp; Pengalaman Gowes Maksimal</h2>
			<p class="section-desc">
				Geser ke samping untuk memilih layanan. Klik kartu untuk melihat rincian detail pengerjaan.
			</p>
		</div>

		<div
			class="horizontal-scroll-container"
			id="servicesSliderContainer"
			bind:this={sliderEl}
			use:dragScroll
			use:reveal={{ variant: 'up', delay: 100 }}
			role="region"
			aria-label="Layanan Spesialis Bengkel"
		>
			{#each loopedServices as service, index (`${service.id}-${index}`)}
				<div
					class="service-card-scroll"
					role="button"
					tabindex="0"
					onclick={() => shop.openServiceDetail(service)}
					onkeydown={(e) => {
						if (e.key === 'Enter' || e.key === ' ') {
							e.preventDefault();
							shop.openServiceDetail(service);
						}
					}}
				>
					<img src={service.image} alt={service.title} />
					<div class="service-content">
						<span class="service-badge">{service.badge}</span>
						<h3 class="service-title">{service.title}</h3>
						<p class="service-desc">{service.shortDesc}</p>
						<span class="service-detail-btn">
							Lihat Detail Servis <i class="ri-arrow-right-line"></i>
						</span>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
