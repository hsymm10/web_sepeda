<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import HeroSection from '#lib/components/HeroSection.svelte';
	import FeaturesBar from '#lib/components/FeaturesBar.svelte';
	import PopularCategories from '#lib/components/PopularCategories.svelte';
	import PromoHighlights from '#lib/components/PromoHighlights.svelte';
	import ProductCatalog from '#lib/components/ProductCatalog.svelte';
	import ServicesSection from '#lib/components/ServicesSection.svelte';
	import SocialHub from '#lib/components/SocialHub.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import MobileDrawer from '#lib/components/MobileDrawer.svelte';
	import CartDrawer from '#lib/components/CartDrawer.svelte';
	import DetailModal from '#lib/components/DetailModal.svelte';
	import ToastContainer from '#lib/components/ToastContainer.svelte';
</script>

<Navbar />
<main>
	<HeroSection />
	<FeaturesBar />
	<PopularCategories />
	<PromoHighlights />
	<ProductCatalog />
	<ServicesSection />
	<SocialHub />
</main>
<Footer />

<MobileDrawer />
<CartDrawer />
<DetailModal />
<ToastContainer />
