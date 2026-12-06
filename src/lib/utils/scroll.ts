import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
	lenisInstance = instance;
}

export function scrollToTarget(target: string | HTMLElement, offset = -80) {
	if (lenisInstance) {
		lenisInstance.scrollTo(target, { offset });
		return;
	}

	const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
	el?.scrollIntoView({ behavior: 'smooth' });
}

