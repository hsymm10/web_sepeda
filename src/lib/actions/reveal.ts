import type { Action } from 'svelte/action';

export interface RevealOptions {
	delay?: number;
	variant?: 'up' | 'fade' | 'scale';
	once?: boolean;
}

/**
 * Svelte action that animates elements into view as the user scrolls.
 * Elements already above or inside the viewport (e.g. after scroll restore on refresh)
 * are revealed immediately.
 */
export const reveal: Action<HTMLElement, RevealOptions | undefined> = (node, options = {}) => {
	const { delay = 0, variant = 'up', once = true } = options;

	node.classList.add('reveal-base', `reveal-${variant}`);
	if (delay > 0) {
		node.style.setProperty('--reveal-delay', `${delay}ms`);
	}

	const show = () => {
		node.classList.add('reveal-visible');
	};

	const hide = () => {
		node.classList.remove('reveal-visible');
	};

	// Reveal immediately if already in or above the viewport (important on refresh mid-page)
	const rect = node.getBoundingClientRect();
	if (rect.top < window.innerHeight * 0.95) {
		requestAnimationFrame(show);
		if (once) return {};
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					show();
					if (once) {
						observer.unobserve(node);
					}
				} else if (!once) {
					hide();
				}
			}
		},
		{
			threshold: 0.1,
			rootMargin: '0px 0px -30px 0px'
		}
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
};

