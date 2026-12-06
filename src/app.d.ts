// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

declare module 'svelte/elements' {
	interface SvelteHTMLElements {
		'iconify-icon': {
			icon?: string;
			class?: string;
			style?: string;
			width?: string | number;
			height?: string | number;
		};
	}
}

export {};
