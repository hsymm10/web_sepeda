<script lang="ts">
	import { onMount } from 'svelte';
	import { dragScroll } from '#lib/actions/dragScroll';
	import { reveal } from '#lib/actions/reveal';
	import { popularCategories } from '#lib/data/store';
	import { shop } from '#lib/stores/shop.svelte';
	import type { ProductCategory } from '#lib/types';
	import { scrollToTarget } from '#lib/utils/scroll';

	const loopedCategories = [...popularCategories, ...popularCategories];

	let sliderEl: HTMLDivElement | undefined = $state();
	let isPaused = $state(false);

	function handleCategoryClick(category: ProductCategory) {
		shop.setCategory(category);
		scrollToTarget('#katalog', -80);
	}

	onMount(() => {
		const container = sliderEl;
		if (!container) return;

		const getStepSize = () => {
			const firstCard = container.querySelector<HTMLElement>('.circular-cat-card');
			if (!firstCard) return 110;
			const styles = getComputedStyle(container);
			const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
			return firstCard.offsetWidth + gap;
		};

		const normalizeLoop = () => {
			const halfWidth = container.scrollWidth / 2;
			if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
				container.scrollLeft -= halfWidth;
			}
		};

		const interval = setInterval(() => {
			if (isPaused) return;
			if (container.scrollWidth <= container.clientWidth + 4) return;

			const halfWidth = container.scrollWidth / 2;
			if (container.scrollLeft >= halfWidth - 4) {
				container.scrollLeft -= halfWidth;
			}

			container.scrollBy({
				left: getStepSize(),
				behavior: 'smooth'
			});
		}, 2500);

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

<section class="circular-categories-section" id="kategori-populer">
	<div class="container">
		<div class="section-header" use:reveal={{ variant: 'up' }}>
			<span class="section-tag">Jelajah Kategori</span>
			<h2 class="section-title">Kategori Populer</h2>
			<p class="section-desc">
				Geser ke samping dengan kursor atau jari Anda untuk melihat pilihan kategori.
			</p>
		</div>

		<div
			class="horizontal-scroll-container"
			id="circularCatSlider"
			bind:this={sliderEl}
			use:dragScroll
			use:reveal={{ variant: 'up', delay: 100 }}
		>
			{#each loopedCategories as cat, index (`${cat.label}-${index}`)}
				<button
					type="button"
					class="circular-cat-card"
					onclick={() => handleCategoryClick(cat.category)}
					style="background: transparent; border: none; padding: 0;"
				>
					<div class="circular-cat-icon"><i class={cat.iconClass}></i></div>
					<span class="circular-cat-label">{cat.label}</span>
				</button>
			{/each}
		</div>
	</div>
</section>
