<script lang="ts">
	import { onMount } from 'svelte';
	import { shop } from '#lib/stores/shop.svelte';
	import { STORE_PHONE_NUMBER } from '#lib/data/store';

	const navItems = [
		{ href: '#beranda', label: 'Beranda' },
		{ href: '#kategori-populer', label: 'Kategori' },
		{ href: '#katalog', label: 'Katalog Produk' },
		{ href: '#layanan', label: 'Layanan Servis' },
		{ href: '#sosmed', label: 'Sosial Media' },
		{ href: '#kontak', label: 'Kontak & Lokasi' }
	];

	let activeSection = $state('#beranda');

	onMount(() => {
		let ticking = false;

		const updateActiveSection = () => {
			ticking = false;

			const nearBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
			if (nearBottom) {
				activeSection = '#kontak';
				return;
			}

			let current = navItems[0].href;
			for (const item of navItems) {
				const el = document.querySelector<HTMLElement>(item.href);
				if (el && el.getBoundingClientRect().top <= 140) {
					current = item.href;
				}
			}
			activeSection = current;
		};

		const handleScroll = () => {
			if (!ticking) {
				ticking = true;
				requestAnimationFrame(updateActiveSection);
			}
		};

		updateActiveSection();
		window.addEventListener('scroll', handleScroll, { passive: true });

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	});
</script>

<header class="navbar">
	<div class="container nav-container">
		<a href="#beranda" class="brand-logo" onclick={() => (activeSection = '#beranda')}>
			<div class="brand-icon">
				<i class="ri-riding-line"></i>
			</div>
			<div class="brand-text">
				<span class="brand-name">PUTRA SUNDA <span>JAYA</span></span>
				<span class="brand-tagline">Bicycle &amp; Spareparts</span>
			</div>
		</a>

		<!-- Navigation Links -->
		<ul class="nav-menu" id="navMenu">
			{#each navItems as item (item.href)}
				<li>
					<a
						href={item.href}
						class="nav-link"
						class:active={activeSection === item.href}
						onclick={() => (activeSection = item.href)}
					>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>

		<!-- Nav Actions -->
		<div class="nav-actions">
			<button
				type="button"
				class="icon-btn"
				onclick={() => shop.toggleCartDrawer(true)}
				title="Keranjang Belanja"
			>
				<i class="ri-shopping-cart-2-line"></i>
				{#if shop.cartCount > 0}
					<span class="badge-count" id="cartBadgeCount">{shop.cartCount}</span>
				{/if}
			</button>

			<a
				href={`https://wa.me/${STORE_PHONE_NUMBER}?text=Halo%20Putra%20Sunda%20Jaya,%20saya%20mau%20bertanya%20produk%20sepeda`}
				target="_blank"
				rel="noopener"
				class="btn btn-whatsapp btn-whatsapp-icon-only"
			>
				<i class="ri-whatsapp-line"></i> <span class="wa-btn-mobile-text">Hubungi WA</span>
			</a>

			<button
				type="button"
				class="icon-btn mobile-toggle"
				id="mobileMenuToggle"
				title="Menu"
				onclick={() => shop.toggleMobileDrawer(true)}
			>
				<i class="ri-menu-line"></i>
			</button>
		</div>
	</div>
</header>
