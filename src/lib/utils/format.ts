import type { CartItem, Product } from '../types';
import { STORE_PHONE_NUMBER } from '../data/store';

export function formatRupiah(amount: number): string {
	return new Intl.NumberFormat('id-ID', {
		style: 'currency',
		currency: 'IDR',
		maximumFractionDigits: 0
	}).format(amount);
}

export function buildCartWhatsAppUrl(cart: CartItem[]): string {
	let text = 'Halo *Putra Sunda Jaya*, saya ingin memesan barang berikut:\n\n';
	let grandTotal = 0;

	cart.forEach((item, idx) => {
		const subtotal = item.price * item.quantity;
		grandTotal += subtotal;
		text += `${idx + 1}. *${item.name}*\n   - Qty: ${item.quantity}x @ ${formatRupiah(item.price)}\n   - Subtotal: ${formatRupiah(subtotal)}\n\n`;
	});

	text += `*Total Pembayaran:* ${formatRupiah(grandTotal)}\n\n`;
	text += 'Mohon bantuannya untuk info stok & rincian ongkos kirim. Terima kasih!';

	return `https://wa.me/${STORE_PHONE_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildProductWhatsAppUrl(product: Product): string {
	const text = `Halo *Putra Sunda Jaya*, saya berminat membeli:\n\n*${product.name}*\nHarga: ${formatRupiah(product.price)}\n\nMohon info stok dan cara pembayarannya. Terima kasih!`;
	return `https://wa.me/${STORE_PHONE_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
	const text = `Halo *Putra Sunda Jaya*, saya ingin memesan layanan servis: *${serviceTitle}*.\n\nMohon info tanggal & jam antrean bengkel yang tersedia. Terima kasih!`;
	return `https://wa.me/${STORE_PHONE_NUMBER}?text=${encodeURIComponent(text)}`;
}

