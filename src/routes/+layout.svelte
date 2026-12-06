<script lang="ts">
	import 'lenis/dist/lenis.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import Lenis from 'lenis';
	import favicon from '#lib/assets/favicon.svg';
	import { shop } from '#lib/stores/shop.svelte';
	import { setLenisInstance } from '#lib/utils/scroll';
	import type { LayoutProps } from './$types';

	const SCROLL_STORAGE_KEY = 'psj_scroll_y';

	let { children }: LayoutProps = $props();
	let lenis: Lenis | null = $state(null);

	onMount(() => {
		if ('scrollRestoration' in history) {
			history.scrollRestoration = 'manual';
		}

		const instance = new Lenis({
			autoRaf: true,
			lerp: 0.1,
			smoothWheel: true
		});

		lenis = instance;
		setLenisInstance(instance);

		// Restore scroll position on refresh
		const savedRaw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
		const savedY = savedRaw ? Number(savedRaw) : 0;
		if (Number.isFinite(savedY) && savedY > 0) {
			requestAnimationFrame(() => {
				instance.scrollTo(savedY, { immediate: true });
			});
		}

		const saveScrollPosition = () => {
			try {
				sessionStorage.setItem(SCROLL_STORAGE_KEY, String(Math.round(instance.scroll)));
			} catch {
				// Ignore storage errors
			}
		};

		instance.on('scroll', saveScrollPosition);
		window.addEventListener('pagehide', saveScrollPosition);
		window.addEventListener('beforeunload', saveScrollPosition);

		const handleAnchorClick = (e: MouseEvent) => {
			const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
			if (!target) return;

			const href = target.getAttribute('href');
			if (!href || href === '#') return;

			const section = document.querySelector<HTMLElement>(href);
			if (section) {
				e.preventDefault();
				instance.scrollTo(section, { offset: -80 });
			}
		};

		document.addEventListener('click', handleAnchorClick);

		return () => {
			saveScrollPosition();
			window.removeEventListener('pagehide', saveScrollPosition);
			window.removeEventListener('beforeunload', saveScrollPosition);
			document.removeEventListener('click', handleAnchorClick);
			setLenisInstance(null);
			instance.destroy();
			lenis = null;
		};
	});

	$effect(() => {
		if (!lenis) return;

		const hasOpenOverlay =
			shop.isCartOpen ||
			shop.isMobileDrawerOpen ||
			shop.quickViewProduct !== null ||
			shop.selectedService !== null;

		if (hasOpenOverlay) {
			lenis.stop();
		} else {
			lenis.start();
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Putra Sunda Jaya | Toko Sepeda &amp; Sparepart Sepeda Terlengkap</title>
	<meta
		name="description"
		content="Toko Sepeda & Sparepart Sepeda Putra Sunda Jaya. Menjual Sepeda Gunung (MTB), Sepeda Balap, Sepeda Lipat, dan Sparepart Original Garansi Resmi di Jakarta Timur."
	/>
</svelte:head>

{@render children()}
