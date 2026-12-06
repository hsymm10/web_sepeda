export type ProductCategory = 'sepeda' | 'sparepart' | 'aksesoris';
export type CategoryFilter = 'semua' | ProductCategory;

export interface Product {
	id: number;
	name: string;
	category: ProductCategory;
	type: string;
	price: number;
	originalPrice?: number;
	discount?: string;
	rating: string;
	badge?: string;
	image: string;
	specs: Record<string, string>;
	description: string;
}

export interface CartItem extends Product {
	quantity: number;
}

export interface ServiceItem {
	id: number;
	title: string;
	badge: string;
	image: string;
	shortDesc: string;
	price: string;
	estimatedTime: string;
	details: string[];
}

export interface PopularCategory {
	label: string;
	iconClass: string;
	category: ProductCategory;
}

export interface ToastMessage {
	id: number;
	message: string;
}

