import type { Action } from 'svelte/action';

/**
 * Svelte action enabling mouse drag-to-scroll on horizontal scroll containers.
 */
export const dragScroll: Action<HTMLElement> = (node) => {
	let isDown = false;
	let startX = 0;
	let scrollLeft = 0;

	const handleMouseDown = (e: MouseEvent) => {
		isDown = true;
		node.classList.add('dragging');
		startX = e.pageX - node.offsetLeft;
		scrollLeft = node.scrollLeft;
	};

	const handleMouseLeave = () => {
		isDown = false;
		node.classList.remove('dragging');
	};

	const handleMouseUp = () => {
		isDown = false;
		node.classList.remove('dragging');
	};

	const handleMouseMove = (e: MouseEvent) => {
		if (!isDown) return;
		e.preventDefault();
		const x = e.pageX - node.offsetLeft;
		const walk = (x - startX) * 2;
		node.scrollLeft = scrollLeft - walk;
	};

	node.addEventListener('mousedown', handleMouseDown);
	node.addEventListener('mouseleave', handleMouseLeave);
	node.addEventListener('mouseup', handleMouseUp);
	node.addEventListener('mousemove', handleMouseMove);

	return {
		destroy() {
			node.removeEventListener('mousedown', handleMouseDown);
			node.removeEventListener('mouseleave', handleMouseLeave);
			node.removeEventListener('mouseup', handleMouseUp);
			node.removeEventListener('mousemove', handleMouseMove);
		}
	};
};

