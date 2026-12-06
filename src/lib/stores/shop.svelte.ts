import type { CartItem, CategoryFilter, Product, ServiceItem, ToastMessage } from '../types';
import { products } from '../data/store';

const browser = typeof window !== 'undefined';

const CART_STORAGE_KEY = 'psj_cart';

function loadInitialCart(): CartItem[] {
	if (!browser) return [];
	try {
		const raw = localStorage.getItem(CART_STORAGE_KEY);
		return raw ? (JSON.parse(raw) as CartItem[]) : [];
	} catch {
		return [];
	}
}

class ShopStore {
	cart = $state<CartItem[]>(loadInitialCart());
	activeCategory = $state<CategoryFilter>('semua');
	isCartOpen = $state<boolean>(false);
	isMobileDrawerOpen = $state<boolean>(false);
	quickViewProduct = $state<Product | null>(null);
	selectedService = $state<ServiceItem | null>(null);
	toasts = $state<ToastMessage[]>([]);

	#toastSeq = 0;

	cartCount = $derived(this.cart.reduce((sum, item) => sum + item.quantity, 0));
	cartTotal = $derived(this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0));

	filteredProducts = $derived.by(() => {
		if (this.activeCategory === 'semua') {
			return products;
		}
		return products.filter((p) => p.category === this.activeCategory);
	});

	#saveCart() {
		if (!browser) return;
		try {
			localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cart));
		} catch {
			// Ignore storage quota/availability errors
		}
	}

	addToCart(product: Product) {
		const existing = this.cart.find((item) => item.id === product.id);
		if (existing) {
			existing.quantity += 1;
		} else {
			this.cart.push({ ...product, quantity: 1 });
		}
		this.#saveCart();
		this.showToast(`"${product.name}" ditambahkan ke keranjang!`);
	}

	updateQuantity(productId: number, change: number) {
		const index = this.cart.findIndex((item) => item.id === productId);
		if (index > -1) {
			this.cart[index].quantity += change;
			if (this.cart[index].quantity <= 0) {
				this.cart.splice(index, 1);
			}
		}
		this.#saveCart();
	}

	removeFromCart(productId: number) {
		this.cart = this.cart.filter((item) => item.id !== productId);
		this.#saveCart();
	}

	setCategory(category: CategoryFilter) {
		this.activeCategory = category;
	}

	openQuickView(product: Product) {
		this.selectedService = null;
		this.quickViewProduct = product;
	}

	openServiceDetail(service: ServiceItem) {
		this.quickViewProduct = null;
		this.selectedService = service;
	}

	closeModal() {
		this.quickViewProduct = null;
		this.selectedService = null;
	}

	toggleCartDrawer(show: boolean) {
		this.isCartOpen = show;
	}

	toggleMobileDrawer(show: boolean) {
		this.isMobileDrawerOpen = show;
	}

	showToast(message: string) {
		const id = ++this.#toastSeq;
		this.toasts.push({ id, message });
		setTimeout(() => {
			this.toasts = this.toasts.filter((t) => t.id !== id);
		}, 3000);
	}
}

export const shop = new ShopStore();
