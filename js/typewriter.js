/**
 * EM-Typewriter v1.0.0
 * Beautiful, lightweight typewriter effect library
 * https://github.com/iamthearsh/EM-Typewriter
 * 
 * @author Emrys
 * @license MIT
 */

(function () {
    'use strict';

    class EMTypewriter {
        constructor(element, options = {}) {
            this.element = element;
            this.words = options.words || ['Hello'];
            this.speed = options.speed || 100;
            this.delay = options.delay || 2000;
            this.loop = options.loop || false;
            this.once = options.once || false;
            this.showCursor = options.cursor !== false;
            this.deleteSpeed = options.deleteSpeed || this.speed / 2;

            this.currentWordIndex = 0;
            this.currentCharIndex = 0;
            this.isDeleting = false;
            this.isComplete = false;
            this.hasStarted = false;

            this.init();
        }

        init() {
            // Add cursor class if enabled
            if (this.showCursor) {
                this.element.classList.add('typewriter-cursor');
            }

            // Use IntersectionObserver to start when visible
            if ('IntersectionObserver' in window) {
                const observer = new IntersectionObserver((entries) => {
                    if (entries[0].isIntersecting && !this.hasStarted) {
                        this.hasStarted = true;
                        this.start();
                        observer.disconnect();
                    }
                }, { threshold: 0.5 });

                observer.observe(this.element);
            } else {
                // Fallback for older browsers
                this.hasStarted = true;
                this.start();
            }
        }

        start() {
            setTimeout(() => this.type(), this.delay / 2);
        }

        type() {
            if (this.isComplete) return;

            const currentWord = this.words[this.currentWordIndex];

            if (this.isDeleting) {
                // Deleting
                this.currentCharIndex--;
                this.element.textContent = currentWord.substring(0, this.currentCharIndex);
                this.element.classList.add('typing');

                if (this.currentCharIndex === 0) {
                    this.isDeleting = false;
                    this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
                    this.element.classList.remove('typing');

                    // Check if we've completed a full cycle
                    if (this.currentWordIndex === 0 && !this.loop) {
                        this.isComplete = true;
                        this.removeCursor();
                        return;
                    }

                    setTimeout(() => this.type(), this.delay / 2);
                    return;
                }

                setTimeout(() => this.type(), this.deleteSpeed);
            } else {
                // Typing
                this.currentCharIndex++;
                this.element.textContent = currentWord.substring(0, this.currentCharIndex);
                this.element.classList.add('typing');

                if (this.currentCharIndex === currentWord.length) {
                    this.element.classList.remove('typing');

                    // If once mode, stop here
                    if (this.once) {
                        this.isComplete = true;
                        this.removeCursor();
                        return;
                    }

                    // Pause before deleting
                    setTimeout(() => {
                        this.isDeleting = true;
                        this.type();
                    }, this.delay);
                    return;
                }

                setTimeout(() => this.type(), this.speed);
            }
        }

        removeCursor() {
            this.element.classList.add('no-cursor');
            this.element.classList.remove('typewriter-cursor');
        }

        // Public methods
        reset() {
            this.currentWordIndex = 0;
            this.currentCharIndex = 0;
            this.isDeleting = false;
            this.isComplete = false;
            this.element.textContent = '';
            this.element.classList.remove('no-cursor', 'typing');
            if (this.showCursor) {
                this.element.classList.add('typewriter-cursor');
            }
        }

        restart() {
            this.reset();
            this.start();
        }

        stop() {
            this.isComplete = true;
        }
    }

    // Auto-initialize from data attributes
    function initTypewriters() {
        const elements = document.querySelectorAll('.typewriter[data-words]');

        elements.forEach(element => {
            try {
                const words = JSON.parse(element.dataset.words);
                const options = {
                    words: words,
                    speed: parseInt(element.dataset.speed) || 100,
                    delay: parseInt(element.dataset.delay) || 2000,
                    loop: element.dataset.loop === 'true',
                    once: element.dataset.once === 'true',
                    cursor: element.dataset.cursor !== 'false'
                };

                new EMTypewriter(element, options);
            } catch (e) {
                console.error('EM-Typewriter: Invalid data-words JSON', e);
            }
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTypewriters);
    } else {
        initTypewriters();
    }

    // Expose globally
    window.EMTypewriter = EMTypewriter;
    window.initTypewriters = initTypewriters;

})();
