document.addEventListener('DOMContentLoaded', function() {
	const navToggle = document.querySelector('.nav-toggle');
	const siteNav = document.querySelector('.site-nav');
	const header = document.querySelector('.site-header');

	if (navToggle && siteNav) {
		navToggle.addEventListener('click', function() {
			const isOpen = siteNav.classList.toggle('open');
			navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
		});
	}

	// Smooth scroll for in-page anchors
	document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
		anchor.addEventListener('click', function(e) {
			const targetId = this.getAttribute('href');
			const targetEl = document.querySelector(targetId);
			if (targetEl) {
				e.preventDefault();
				targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
				// Close mobile nav after click
				if (siteNav && siteNav.classList.contains('open')) {
					siteNav.classList.remove('open');
					navToggle && navToggle.setAttribute('aria-expanded', 'false');
				}
			}
		});
	});

	// Header shadow on scroll
	window.addEventListener('scroll', function() {
		const y = window.scrollY || window.pageYOffset;
		if (header) header.style.boxShadow = y > 8 ? '0 6px 20px rgba(0,0,0,.12)' : 'none';
	});

	// Infinite marquee duplication for seamless loop
	const marquee = document.getElementById('marqueeTrack');
	if (marquee) {
		const copy = marquee.innerHTML;
		marquee.innerHTML = copy + copy + copy; // triple for smoothness on wide screens
	}

	// Simple Lightbox for portfolio
	const lightbox = document.getElementById('lightbox');
	const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
	const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

	document.querySelectorAll('[data-lightbox]').forEach(function(link) {
		link.addEventListener('click', function(e) {
			e.preventDefault();
			const href = this.getAttribute('href');
			if (lightbox && lightboxImg && href) {
				lightboxImg.src = href;
				lightbox.classList.add('open');
				lightbox.setAttribute('aria-hidden', 'false');
			}
		});
	});

	function closeLightbox() {
		if (!lightbox) return;
		lightbox.classList.remove('open');
		lightbox.setAttribute('aria-hidden', 'true');
		if (lightboxImg) lightboxImg.src = '';
	}

	if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
	if (lightbox) lightbox.addEventListener('click', function(e) {
		if (e.target === lightbox) closeLightbox();
	});

	document.addEventListener('keydown', function(e) {
		if (e.key === 'Escape') closeLightbox();
	});

	// Hero Carousel autoplay + dots
	const track = document.querySelector('.hc-track');
	const dots = Array.from(document.querySelectorAll('.hc-dot'));
	let index = 0;
	function goTo(i) {
		if (!track) return;
		index = (i + dots.length) % dots.length;
		track.style.transform = 'translateX(' + (-100 * index) + 'vw)';
		dots.forEach((d, di) => d.classList.toggle('is-active', di === index));
	}
	let timer;
	function start() {
		stop();
		timer = setInterval(() => goTo(index + 1), 4000);
	}
	function stop() { if (timer) clearInterval(timer); }
	if (track && dots.length) {
		dots.forEach(d => d.addEventListener('click', () => { goTo(parseInt(d.dataset.index || '0', 10)); start(); }));
		track.addEventListener('mouseenter', stop);
		track.addEventListener('mouseleave', start);
		start();
	}
});
