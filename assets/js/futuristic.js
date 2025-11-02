/**
 * Futuristic Mathematical Landing Page - Interactive JavaScript
 */

(function() {
	'use strict';

	// Initialize when DOM is ready
	document.addEventListener('DOMContentLoaded', function() {
		initAnimatedBackground();
		initNavigation();
		initSmoothScroll();
		initMathematicalVisualizations();
		initStatisticsCounter();
		initContactForm();
		initScrollAnimations();
	});

	/**
	 * Animated Mathematical Background Canvas
	 */
	function initAnimatedBackground() {
		const canvas = document.getElementById('mathCanvas');
		if (!canvas) return;

		const ctx = canvas.getContext('2d');
		let animationId;
		let particles = [];
		const particleCount = 100;

		// Set canvas size
		function resizeCanvas() {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		}
		resizeCanvas();
		window.addEventListener('resize', resizeCanvas);

		// Particle class
		class Particle {
			constructor() {
				this.reset();
			}

			reset() {
				this.x = Math.random() * canvas.width;
				this.y = Math.random() * canvas.height;
				this.vx = (Math.random() - 0.5) * 0.5;
				this.vy = (Math.random() - 0.5) * 0.5;
				this.size = Math.random() * 2 + 1;
				this.opacity = Math.random() * 0.5 + 0.2;
			}

			update() {
				this.x += this.vx;
				this.y += this.vy;

				// Wrap around edges
				if (this.x < 0) this.x = canvas.width;
				if (this.x > canvas.width) this.x = 0;
				if (this.y < 0) this.y = canvas.height;
				if (this.y > canvas.height) this.y = 0;
			}

			draw() {
				ctx.beginPath();
				ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
				ctx.fill();

				// Draw connections
				particles.forEach(particle => {
					const dx = this.x - particle.x;
					const dy = this.y - particle.y;
					const distance = Math.sqrt(dx * dx + dy * dy);

					if (distance < 150) {
						ctx.beginPath();
						ctx.moveTo(this.x, this.y);
						ctx.lineTo(particle.x, particle.y);
						ctx.strokeStyle = `rgba(0, 212, 255, ${0.2 * (1 - distance / 150)})`;
						ctx.lineWidth = 0.5;
						ctx.stroke();
					}
				});
			}
		}

		// Create particles
		for (let i = 0; i < particleCount; i++) {
			particles.push(new Particle());
		}

		// Draw mathematical equations on background
		function drawEquations() {
			ctx.save();
			ctx.globalAlpha = 0.1;
			ctx.fillStyle = 'rgba(0, 212, 255, 0.3)';
			ctx.font = '20px Rajdhani';
			
			const equations = [
				'e^(iπ) + 1 = 0',
				'φ = (1 + √5) / 2',
				'∫ f(x)dx',
				'∇ × F = 0',
				'∑(n=1 to ∞)',
				'lim(x→∞)'
			];

			equations.forEach((eq, index) => {
				const x = (canvas.width / equations.length) * index + 50;
				const y = 100 + Math.sin(Date.now() / 2000 + index) * 50;
				ctx.fillText(eq, x, y);
			});
			ctx.restore();
		}

		// Animation loop
		function animate() {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			
			// Draw equations
			drawEquations();

			// Update and draw particles
			particles.forEach(particle => {
				particle.update();
				particle.draw();
			});

			animationId = requestAnimationFrame(animate);
		}

		animate();
	}

	/**
	 * Navigation functionality
	 */
	function initNavigation() {
		const navLinks = document.querySelectorAll('.nav-links a');
		const menuToggle = document.querySelector('.menu-toggle');
		const nav = document.querySelector('.main-nav');

		// Smooth scroll to section
		navLinks.forEach(link => {
			link.addEventListener('click', function(e) {
				e.preventDefault();
				const targetId = this.getAttribute('data-section') || this.getAttribute('href').substring(1);
				const targetSection = document.getElementById(targetId);
				
				if (targetSection) {
					const navHeight = nav.offsetHeight;
					const targetPosition = targetSection.offsetTop - navHeight;
					
					window.scrollTo({
						top: targetPosition,
						behavior: 'smooth'
					});

					// Update active state
					navLinks.forEach(l => l.classList.remove('active'));
					this.classList.add('active');
				}
			});
		});

		// Mobile menu toggle
		if (menuToggle) {
			menuToggle.addEventListener('click', function() {
				const links = document.querySelector('.nav-links');
				links.classList.toggle('active');
			});
		}

		// Update active nav on scroll
		window.addEventListener('scroll', function() {
			const scrollPos = window.scrollY + 200;
			
			navLinks.forEach(link => {
				const sectionId = link.getAttribute('data-section') || link.getAttribute('href').substring(1);
				const section = document.getElementById(sectionId);
				
				if (section) {
					if (scrollPos >= section.offsetTop && 
						scrollPos < section.offsetTop + section.offsetHeight) {
						navLinks.forEach(l => l.classList.remove('active'));
						link.classList.add('active');
					}
				}
			});
		});
	}

	/**
	 * Smooth scroll for CTA buttons
	 */
	function initSmoothScroll() {
		const ctaButtons = document.querySelectorAll('.cta-button[data-target]');
		
		ctaButtons.forEach(button => {
			button.addEventListener('click', function() {
				const targetId = this.getAttribute('data-target');
				const targetSection = document.getElementById(targetId);
				const nav = document.querySelector('.main-nav');
				
				if (targetSection) {
					const navHeight = nav.offsetHeight;
					const targetPosition = targetSection.offsetTop - navHeight;
					
					window.scrollTo({
						top: targetPosition,
						behavior: 'smooth'
					});
				}
			});
		});
	}

	/**
	 * Mathematical Visualizations
	 */
	function initMathematicalVisualizations() {
		// Fractal visualization
		initFractalVisualization();
		
		// Interactive plot
		initInteractivePlot();
		
		// Concept card previews
		initConceptPreviews();
	}

	/**
	 * Fractal Visualization (Mandelbrot-like)
	 */
	function initFractalVisualization() {
		const container = document.getElementById('fractalVisual');
		if (!container) return;

		const canvas = document.createElement('canvas');
		canvas.width = container.offsetWidth || 500;
		canvas.height = container.offsetHeight || 500;
		container.appendChild(canvas);

		const ctx = canvas.getContext('2d');
		const imageData = ctx.createImageData(canvas.width, canvas.height);
		let time = 0;

		function drawFractal() {
			const width = canvas.width;
			const height = canvas.height;
			
			for (let y = 0; y < height; y++) {
				for (let x = 0; x < width; x++) {
					const index = (y * width + x) * 4;
					
					// Simple fractal-like pattern
					const cx = (x / width - 0.5) * 4;
					const cy = (y / height - 0.5) * 4;
					const t = time * 0.001;
					
					const value = Math.sin(cx * 10 + t) * Math.cos(cy * 10 + t) * 0.5 + 0.5;
					
					// Color based on value
					const r = Math.floor(value * 0 + (1 - value) * 0);
					const g = Math.floor(value * 212 + (1 - value) * 123);
					const b = Math.floor(value * 255 + (1 - value) * 191);
					
					imageData.data[index] = r;
					imageData.data[index + 1] = g;
					imageData.data[index + 2] = b;
					imageData.data[index + 3] = 255;
				}
			}
			
			ctx.putImageData(imageData, 0, 0);
			time++;
			requestAnimationFrame(drawFractal);
		}

		drawFractal();
	}

	/**
	 * Interactive Mathematical Plot
	 */
	function initInteractivePlot() {
		const container = document.getElementById('interactivePlot');
		if (!container) return;

		const canvas = document.createElement('canvas');
		canvas.width = container.offsetWidth || 500;
		canvas.height = container.offsetHeight || 500;
		container.appendChild(canvas);

		const ctx = canvas.getContext('2d');
		let time = 0;

		function drawPlot() {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			
			const width = canvas.width;
			const height = canvas.height;
			const centerX = width / 2;
			const centerY = height / 2;
			const scale = 50;
			
			ctx.strokeStyle = 'rgba(0, 212, 255, 0.8)';
			ctx.lineWidth = 2;
			
			// Draw axes
			ctx.beginPath();
			ctx.moveTo(0, centerY);
			ctx.lineTo(width, centerY);
			ctx.moveTo(centerX, 0);
			ctx.lineTo(centerX, height);
			ctx.stroke();
			
			// Draw mathematical function (sine wave with phase)
			ctx.beginPath();
			ctx.strokeStyle = 'rgba(0, 212, 255, 1)';
			ctx.lineWidth = 3;
			
			for (let x = 0; x < width; x += 2) {
				const t = (x - centerX) / scale;
				const y = Math.sin(t + time * 0.01) * scale * 2;
				const pixelY = centerY - y;
				
				if (x === 0) {
					ctx.moveTo(x, pixelY);
				} else {
					ctx.lineTo(x, pixelY);
				}
			}
			
			ctx.stroke();
			time++;
			requestAnimationFrame(drawPlot);
		}

		drawPlot();
	}

	/**
	 * Concept Card Previews
	 */
	function initConceptPreviews() {
		const cards = document.querySelectorAll('.concept-card');
		
		cards.forEach(card => {
			const preview = card.querySelector('[class*="-preview"]');
			if (!preview) return;

			const canvas = document.createElement('canvas');
			canvas.width = preview.offsetWidth || 300;
			canvas.height = preview.offsetHeight || 200;
			preview.appendChild(canvas);

			const ctx = canvas.getContext('2d');
			let time = 0;

			function drawPreview() {
				ctx.clearRect(0, 0, canvas.width, canvas.height);
				
				const width = canvas.width;
				const height = canvas.height;
				
				ctx.strokeStyle = 'rgba(0, 212, 255, 0.6)';
				ctx.lineWidth = 1.5;
				
				// Draw different patterns based on concept type
				const concept = card.getAttribute('data-concept');
				
				if (concept === 'fractals') {
					// Draw fractal pattern
					for (let i = 0; i < 5; i++) {
						drawFractalPattern(ctx, width, height, i, time);
					}
				} else if (concept === 'geometry') {
					// Draw geometric shapes
					drawGeometricShapes(ctx, width, height, time);
				} else if (concept === 'topology') {
					// Draw topological surface
					drawTopologySurface(ctx, width, height, time);
				} else if (concept === 'number-theory') {
					// Draw Fibonacci spiral
					drawFibonacciSpiral(ctx, width, height, time);
				} else if (concept === 'differential-equations') {
					// Draw wave equation
					drawWaveEquation(ctx, width, height, time);
				} else if (concept === 'probability') {
					// Draw normal distribution
					drawNormalDistribution(ctx, width, height);
				} else {
					// Default pattern
					drawDefaultPattern(ctx, width, height, time);
				}
				
				time += 0.02;
				requestAnimationFrame(drawPreview);
			}

			drawPreview();
		});
	}

	// Helper drawing functions
	function drawFractalPattern(ctx, width, height, level, time) {
		ctx.beginPath();
		const centerX = width / 2;
		const centerY = height / 2;
		const radius = 30 + level * 15;
		
		for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
			const x = centerX + Math.cos(angle + time) * radius * (1 + Math.sin(angle * 3 + time) * 0.3);
			const y = centerY + Math.sin(angle + time) * radius * (1 + Math.sin(angle * 3 + time) * 0.3);
			
			if (angle === 0) {
				ctx.moveTo(x, y);
			} else {
				ctx.lineTo(x, y);
			}
		}
		ctx.closePath();
		ctx.stroke();
	}

	function drawGeometricShapes(ctx, width, height, time) {
		const centerX = width / 2;
		const centerY = height / 2;
		
		// Rotating cube visualization
		for (let i = 0; i < 8; i++) {
			const angle = (i / 8) * Math.PI * 2 + time;
			const radius = 40;
			const x = centerX + Math.cos(angle) * radius;
			const y = centerY + Math.sin(angle) * radius;
			
			ctx.beginPath();
			ctx.arc(x, y, 5, 0, Math.PI * 2);
			ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
			ctx.fill();
			
			ctx.beginPath();
			ctx.moveTo(centerX, centerY);
			ctx.lineTo(x, y);
			ctx.stroke();
		}
	}

	function drawTopologySurface(ctx, width, height, time) {
		const centerX = width / 2;
		const centerY = height / 2;
		
		// Torus-like structure
		for (let i = 0; i < 20; i++) {
			const angle1 = (i / 20) * Math.PI * 2;
			const angle2 = angle1 + time;
			const radius1 = 50;
			const radius2 = 20;
			
			const x = centerX + Math.cos(angle1) * radius1 + Math.cos(angle2) * radius2;
			const y = centerY + Math.sin(angle1) * radius1 + Math.sin(angle2) * radius2;
			
			ctx.beginPath();
			ctx.arc(x, y, 3, 0, Math.PI * 2);
			ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
			ctx.fill();
		}
	}

	function drawFibonacciSpiral(ctx, width, height, time) {
		const centerX = width / 2;
		const centerY = height / 2;
		
		ctx.beginPath();
		let radius = 5;
		for (let angle = 0; angle < Math.PI * 4; angle += 0.1) {
			const x = centerX + Math.cos(angle) * radius;
			const y = centerY + Math.sin(angle) * radius;
			
			if (angle === 0) {
				ctx.moveTo(x, y);
			} else {
				ctx.lineTo(x, y);
			}
			radius += 0.3;
		}
		ctx.stroke();
	}

	function drawWaveEquation(ctx, width, height, time) {
		ctx.beginPath();
		for (let x = 0; x < width; x += 2) {
			const t = x / width * Math.PI * 2;
			const y = height / 2 + Math.sin(t * 2 + time) * 30;
			
			if (x === 0) {
				ctx.moveTo(x, y);
			} else {
				ctx.lineTo(x, y);
			}
		}
		ctx.stroke();
	}

	function drawNormalDistribution(ctx, width, height) {
		ctx.beginPath();
		const centerX = width / 2;
		
		for (let x = 0; x < width; x += 2) {
			const deviation = (x - centerX) / (width / 4);
			const y = height / 2 - Math.exp(-deviation * deviation / 2) * 60;
			
			if (x === 0) {
				ctx.moveTo(x, y);
			} else {
				ctx.lineTo(x, y);
			}
		}
		ctx.stroke();
	}

	function drawDefaultPattern(ctx, width, height, time) {
		const centerX = width / 2;
		const centerY = height / 2;
		
		ctx.beginPath();
		for (let i = 0; i < 50; i++) {
			const angle = (i / 50) * Math.PI * 2 + time;
			const radius = 30 + Math.sin(angle * 3 + time) * 10;
			const x = centerX + Math.cos(angle) * radius;
			const y = centerY + Math.sin(angle) * radius;
			
			if (i === 0) {
				ctx.moveTo(x, y);
			} else {
				ctx.lineTo(x, y);
			}
		}
		ctx.closePath();
		ctx.stroke();
	}

	/**
	 * Statistics Counter Animation
	 */
	function initStatisticsCounter() {
		const statValues = document.querySelectorAll('.stat-value');
		
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					const target = entry.target;
					const targetValue = target.getAttribute('data-target');
					
					if (targetValue === '∞') {
						target.textContent = '∞';
						return;
					}
					
					const finalValue = parseInt(targetValue);
					animateCounter(target, 0, finalValue, 2000);
					observer.unobserve(target);
				}
			});
		}, { threshold: 0.5 });

		statValues.forEach(stat => observer.observe(stat));
	}

	function animateCounter(element, start, end, duration) {
		const startTime = performance.now();
		
		function update(currentTime) {
			const elapsed = currentTime - startTime;
			const progress = Math.min(elapsed / duration, 1);
			
			// Easing function
			const easeOutQuad = 1 - (1 - progress) * (1 - progress);
			const current = Math.floor(start + (end - start) * easeOutQuad);
			
			element.textContent = current;
			
			if (progress < 1) {
				requestAnimationFrame(update);
			} else {
				element.textContent = end;
			}
		}
		
		requestAnimationFrame(update);
	}

	/**
	 * Contact Form Handler
	 */
	function initContactForm() {
		const form = document.getElementById('contactForm');
		if (!form) return;

		form.addEventListener('submit', function(e) {
			e.preventDefault();
			
			const formData = new FormData(form);
			const data = Object.fromEntries(formData);
			
			// Here you would typically send the data to a server
			console.log('Form submitted:', data);
			
			// Show success message
			const button = form.querySelector('button[type="submit"]');
			const originalText = button.querySelector('span').textContent;
			button.querySelector('span').textContent = 'Message Sent!';
			button.disabled = true;
			
			setTimeout(() => {
				button.querySelector('span').textContent = originalText;
				button.disabled = false;
				form.reset();
			}, 3000);
		});
	}

	/**
	 * Scroll Animations
	 */
	function initScrollAnimations() {
		const animatedElements = document.querySelectorAll('.concept-card, .equation-item, .stat-item');
		
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry, index) => {
				if (entry.isIntersecting) {
					setTimeout(() => {
						entry.target.style.opacity = '1';
						entry.target.style.transform = 'translateY(0)';
					}, index * 100);
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.1 });

		animatedElements.forEach(element => {
			element.style.opacity = '0';
			element.style.transform = 'translateY(30px)';
			element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
			observer.observe(element);
		});
	}

})();

