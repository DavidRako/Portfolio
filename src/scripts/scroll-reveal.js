const targets = document.querySelectorAll('[data-animate]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!('IntersectionObserver' in window) || prefersReducedMotion) {
	// Kein IntersectionObserver oder reduzierte Bewegung gewünscht: Content direkt sichtbar,
	// CSS unter @media (prefers-reduced-motion: reduce) verhindert ohnehin jede Animation.
	targets.forEach((el) => el.classList.add('is-visible'));
} else {
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				// Blendet ein, sobald die Sektion in den Viewport kommt, und wieder aus,
				// sobald sie ihn wieder verlässt (z. B. beim Hochscrollen) - läuft bei
				// jedem Rein-/Rausscrollen erneut, nicht nur beim ersten Erscheinen.
				entry.target.classList.toggle('is-visible', entry.isIntersecting);
			});
		},
		{ threshold: 0.15 }
	);

	targets.forEach((el) => observer.observe(el));
}
