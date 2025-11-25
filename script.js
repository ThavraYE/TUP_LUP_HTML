document.addEventListener('DOMContentLoaded', () => {
            const track = document.getElementById('swiper-track');
            const container = document.getElementById('swiper-container');
            const slides = Array.from(document.querySelectorAll('.swiper-slide'));
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const dotsContainer = document.getElementById('dots-container');
            const totalSlides = slides.length;
            const autoSlideInterval = 5000; // 5 seconds

            let currentIndex = 0;
            let slideTimer;
            let isTransitioning = false;

            // --- Core Swiper Logic ---

            /**
             * Updates the track's position based on the currentIndex.
             * @param {boolean} smooth - Whether to use a CSS transition for smooth movement.
             */
            const updateSlidePosition = (smooth = true) => {
                const offset = -currentIndex * 100;
                track.style.transition = smooth ? 'transform 0.5s ease-in-out' : 'none';
                track.style.transform = `translateX(${offset}%)`;
                
                // Update dots
                updateDots();
            };

            /**
             * Moves the swiper to a new index, handling the auto-loop.
             * @param {number} newIndex - The target index.
             */
            const goToSlide = (newIndex) => {
                if (isTransitioning) return;
                
                // Calculate the true next index in the loop
                const nextIndex = (newIndex + totalSlides) % totalSlides;
                
                // Set the current index and trigger transition
                currentIndex = nextIndex;
                updateSlidePosition(true);

                // Restart the auto-slide timer after manual interaction
                restartTimer();
            };

            // --- Auto-Loop Timer ---

            const startTimer = () => {
                slideTimer = setInterval(() => {
                    currentIndex = (currentIndex + 1) % totalSlides;
                    updateSlidePosition(true);
                }, autoSlideInterval);
            };

            const stopTimer = () => {
                clearInterval(slideTimer);
            };

            const restartTimer = () => {
                stopTimer();
                startTimer();
            };


            // --- Navigation and Indicators ---

            prevBtn.addEventListener('click', () => {
                goToSlide(currentIndex - 1);
            });

            nextBtn.addEventListener('click', () => {
                goToSlide(currentIndex + 1);
            });

            const createDots = () => {
                for (let i = 0; i < totalSlides; i++) {
                    const dot = document.createElement('button');
                    dot.classList.add('w-3', 'h-3', 'rounded-full', 'bg-white', 'opacity-50', 'transition-opacity', 'duration-300', 'shadow-md');
                    dot.setAttribute('data-index', i);
                    dot.addEventListener('click', () => goToSlide(i));
                    dotsContainer.appendChild(dot);
                }
            };

            const updateDots = () => {
                const dots = Array.from(dotsContainer.children);
                dots.forEach((dot, index) => {
                    if (index === currentIndex) {
                        dot.classList.replace('opacity-50', 'opacity-100');
                    } else {
                        dot.classList.replace('opacity-100', 'opacity-50');
                    }
                });
            };

            // --- Touch/Swipe Functionality (Mobile Responsive) ---

            let touchStartX = 0;
            let touchDist = 0;
            const swipeThreshold = 50; // Minimum pixel distance for a swipe

            container.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].clientX;
                isTransitioning = false;
                stopTimer(); // Pause auto-slide while touching
            }, { passive: true });

            container.addEventListener('touchmove', (e) => {
                if (!touchStartX) return;
                const currentX = e.touches[0].clientX;
                touchDist = currentX - touchStartX;
                
                // Update position manually during the drag/swipe
                const containerWidth = container.offsetWidth;
                const currentOffset = -currentIndex * containerWidth;
                const newOffset = currentOffset + touchDist;
                
                // Set transition to none for smooth dragging without snapping
                track.style.transition = 'none';
                track.style.transform = `translateX(${newOffset}px)`;

            }, { passive: true });

            container.addEventListener('touchend', () => {
                if (Math.abs(touchDist) > swipeThreshold) {
                    if (touchDist > 0) {
                        // Swipe right (go previous)
                        goToSlide(currentIndex - 1);
                    } else {
                        // Swipe left (go next)
                        goToSlide(currentIndex + 1);
                    }
                } else {
                    // Snap back if swipe distance was too short
                    updateSlidePosition(true); 
                    restartTimer();
                }
                
                // Reset touch state
                touchStartX = 0;
                touchDist = 0;
                isTransitioning = false; // Allow new interaction
                restartTimer();
            });

            // --- Initialization ---

            createDots();
            startTimer(); // Start the automatic loop
            updateSlidePosition(false); // Initialize position without transition
});
tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                }
            }
}

const jumpLink = document.getElementById('Dean');
const targetSection = document.getElementById('target_Dean');

        // 4. Attach an event listener to the link
jumpLink.addEventListener('click', function(event) {
            
            // a. **Prevent the default anchor jump** //    (which is instantaneous and not smooth)
            event.preventDefault(); 

            // b. Use the scrollIntoView method on the target element
            //    The 'smooth' behavior handles the animation
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start' // Aligns the top of the element to the top of the viewport
            });
})
const jumpLinkViceDean = document.getElementById('ViceDean');
const targetViceDean = document.getElementById('targetViceDean');

jumpLinkViceDean.addEventListener('click',function(ViceDeanEvent){
    ViceDeanEvent.preventDefault();
    targetViceDean.scrollIntoView({
        behavior:'smooth',
        block: 'start'
    });
})

const FoeViewMore = document.getElementById('FoeViewMore');
const FoeDetail = document.getElementById('FoeDetail');
FoeViewMore.addEventListener('click', function() {
    FoeDetail.style.height = '400px';
});