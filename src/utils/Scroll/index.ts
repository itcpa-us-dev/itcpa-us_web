import { animate } from 'framer-motion';

// Slow wind-up, fast middle, soft landing
const EASE: [number, number, number, number] = [0.8, 0, 0.15, 1];

let stopCurrent: (() => void) | undefined;

/**
 * Glides to a section and moves keyboard focus there, so the next Tab continues from
 * that section. The fixed header's height comes from `scroll-margin-top` in index.scss.
 */
export const scrollTo = (href: string) => {
	const el = document.querySelector<HTMLElement>(href);
	if (!el) return;
	stopCurrent?.();
	el.tabIndex = -1;
	el.focus({ preventScroll: true });

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		el.scrollIntoView({ behavior: 'instant' });
		return;
	}

	const start = window.scrollY;
	const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
	// Measured on every frame: the page can change height while images load on the way
	const target = () => Math.max(0, el.getBoundingClientRect().top + window.scrollY - margin);
	// 0.7s for a neighbouring section, up to 1.2s across the whole page
	const duration = Math.min(1.2, 0.7 + Math.abs(target() - start) / 16000);

	const animation = animate(0, 1, {
		duration,
		ease: EASE,
		// "instant" keeps the CSS smooth scrolling from fighting each step
		onUpdate: (p) => window.scrollTo({ top: start + (target() - start) * p, behavior: 'instant' }),
		onComplete: () => stopCurrent?.(),
	});

	// The visitor always wins: scrolling, touching or pressing a key ends the glide
	const events = ['wheel', 'touchstart', 'keydown'] as const;
	const stop = () => {
		animation.stop();
		events.forEach((name) => window.removeEventListener(name, stop));
		stopCurrent = undefined;
	};
	events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
	stopCurrent = stop;
};
